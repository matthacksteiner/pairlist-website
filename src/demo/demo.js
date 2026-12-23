// The Pairlist server, running in the page. It answers the requests of the unchanged web app from a database in
// memory, so the demo needs no server and nothing anybody types leaves their browser.
import { Buffer } from "node:buffer";
import { createApp } from "pairlist/server/app.js";
import { openDatabase } from "./db.js";
import samples from "./samples.js";

const network = window.fetch.bind(window);
const password = "demo-household";
const app = await createApp(await openDatabase(), { secure: false, contact: "", setupPassword: password });

let session = "";

async function handle(init) {
	const headers = new Headers(init.headers);
	headers.set("X-Pairlist", "1");
	// A browser does not let a page set a cookie header, so the server gets a plain stand-in for the request.
	const values = { get: (name) => (name === "cookie" ? session : headers.get(name)) };
	const { body } = new Response(init.body);
	const signal = init.signal ?? new AbortController().signal;
	const request = { method: "POST", url: location.origin + "/api", headers: values, body, signal };
	return app.handle(request, "127.0.0.1");
}

async function call(action, data) {
	const cookies = [];
	const append = Headers.prototype.append;
	// The same rule hides Set-Cookie in the answer, so the session is picked up while the server writes it.
	Headers.prototype.append = function (name, value) {
		if (name === "Set-Cookie") cookies.push(value.split(";")[0]);
		else append.call(this, name, value);
	};
	try {
		const response = await handle({ body: JSON.stringify({ ...data, action }) });
		const result = await response.json();
		if (!response.ok) throw new Error(result.error);
		if (cookies.length) session = cookies[0];
		return result;
	} finally {
		Headers.prototype.append = append;
	}
}

function date(days) {
	const day = new Date();
	day.setDate(day.getDate() + days);
	return new Intl.DateTimeFormat("en-CA").format(day);
}

async function household(sample) {
	await call("register", { name: "Alex", password, code: password });
	const alex = session;
	const { code } = await call("invite");
	await call("register", { name: "Sam", password, code });
	const sam = session;
	session = alex;

	const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
	const save = (p, [title, priority = 4, days, assigned = 0, repeat = ""]) =>
		call("save", {
			title,
			notes: "",
			p,
			priority,
			assigned,
			repeat,
			zone,
			due: days === undefined ? "" : date(days),
			alarm: 0,
		});

	let position = 0;
	for (const [name, tasks] of [sample.home, sample.groceries, sample.trip, sample.garden]) {
		const id = ++position;
		await call("project", { name });
		await call("project", { id, name, members: ["Sam"] });
		for (const task of tasks) {
			const saved = await save(id, [task].flat());
			if (task !== sample.trip[1][0]) continue;
			await call("comment", { id: saved.id, body: sample.comments[0] });
			session = sam;
			await call("comment", { id: saved.id, body: sample.comments[1] });
			session = alex;
		}
	}
	for (const title of sample.inbox) await save(0, [title]);
}

globalThis.Buffer = Buffer;
await household(samples[localStorage.getItem("language")] ?? samples.en);

window.fetch = async (input, init = {}) => {
	if (input === "/release-notes.json") return network("release-notes.json");
	if (input !== "/api") return network(input, init);
	// Signing out would end at a form nobody has a password for, so it starts the demo again.
	if (JSON.parse(init.body).action === "logout") location.reload();
	return handle(init);
};

setInterval(() => app.tick(Date.now()), 10000);
await import(new URL("app.js", import.meta.url).href);
