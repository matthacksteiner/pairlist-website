// Fetches the app from its repository before a build. The docs pages read its Markdown files from .app/docs, and the
// demo is its unchanged web app together with its server, bundled for the browser, in public/demo-app.
// Set APP_DIR to a local checkout to build from that instead.
import { execFileSync } from "node:child_process";
import { cp, copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));
const source = join(root, ".app");
const demo = join(root, "public/demo-app");
const archive = "https://codeload.github.com/matthacksteiner/pairlist/tar.gz/refs/heads/main";
const parts = ["server", "public", "docs"];

async function download() {
	await rm(source, { recursive: true, force: true });
	await mkdir(source, { recursive: true });
	if (process.env.APP_DIR) {
		for (const part of parts) await cp(resolve(root, process.env.APP_DIR, part), join(source, part), { recursive: true });
		return;
	}
	const response = await fetch(archive, { signal: AbortSignal.timeout(60000) });
	if (!response.ok) throw new Error(`Could not download the Pairlist app: ${response.status}`);
	const file = join(source, "app.tar.gz");
	await writeFile(file, Buffer.from(await response.arrayBuffer()));
	execFileSync("tar", ["-xzf", file, "-C", source, "--strip-components=1"]);
	await rm(file);
}

async function buildDemo() {
	await rm(demo, { recursive: true, force: true });
	const { files } = await import(join(source, "server/files.js"));
	for (const [path, [file, type]] of Object.entries(files)) {
		// The demo runs in one tab without a service worker, and it is not an app to install.
		if (path === "/sw.js" || path === "/manifest.webmanifest") continue;
		const target = join(demo, path === "/" ? "index.html" : path);
		await mkdir(dirname(target), { recursive: true });
		if (type === "text/css") {
			const css = await readFile(join(source, file), "utf8");
			await writeFile(target, css.replaceAll('url("/', 'url("'));
		} else if (type === "text/html") {
			const html = await readFile(join(source, file), "utf8");
			const page = html
				.replace(/\s*<link rel="manifest"[^>]*>/, "")
				.replaceAll(/(href|src)="\//g, '$1="')
				.replace('<script src="theme.js">', '<script src="start.js"></script>\n    <script src="theme.js">')
				.replace('src="app.js"', 'src="demo.js"');
			if (!["start.js", "demo.js", "noindex"].every((part) => page.includes(part)))
				throw new Error("The page of the app has changed, adapt scripts/app.mjs");
			await writeFile(target, page);
		} else await copyFile(join(source, file), target);
	}
	await copyFile(join(root, "src/demo/start.js"), join(demo, "start.js"));
	await copyFile(join(root, "node_modules/sql.js/dist/sql-wasm-browser.wasm"), join(demo, "sqlite.wasm"));
	await build({
		entryPoints: [join(root, "src/demo/demo.js")],
		outfile: join(demo, "demo.js"),
		bundle: true,
		minify: true,
		format: "esm",
		platform: "browser",
		target: "es2022",
		logLevel: "warning",
		alias: {
			"pairlist/server": join(source, "server"),
			"node:crypto": join(root, "src/demo/crypto.js"),
			"node:util": join(root, "src/demo/crypto.js"),
			"node:buffer": join(root, "src/demo/buffer.js"),
			"csv-parse/sync": join(root, "node_modules/csv-parse/dist/esm/sync.js"),
		},
	});
}

/** @returns {import("astro").AstroIntegration} */
export function app() {
	return {
		name: "pairlist-app",
		hooks: {
			"astro:config:setup": async ({ command, isRestart }) => {
				if (isRestart || (command !== "build" && command !== "dev")) return;
				await download();
				await buildDemo();
			},
		},
	};
}
