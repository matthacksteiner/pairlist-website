import { Marked } from "marked";
import userGuide from "../.app/docs/user-guide.md?raw";
import configuration from "../.app/docs/configuration.md?raw";
import operations from "../.app/docs/operations.md?raw";
import troubleshooting from "../.app/docs/troubleshooting.md?raw";
import { repository } from "./release";
import { routes, type Page } from "./routes";

// The documentation is written in the repository of the app. Here it only gets a title and a description for search.
export const docs = {
	"user-guide": {
		name: "User guide",
		title: "User guide: tasks, sharing, reminders, voice | Pairlist",
		description: "How to use Pairlist in the browser and on Android: quick input, sharing, recurring tasks, reminders, voice input, backups and the Todoist import.",
		source: userGuide,
	},
	configuration: {
		name: "Configuration",
		title: "Configuration: Docker, nginx and Cloudflare | Pairlist",
		description: "Every setting of a Pairlist server and the ways to run it: Docker Compose with Caddy, behind nginx, without Docker or on Cloudflare Workers.",
		source: configuration,
	},
	operations: {
		name: "Operations",
		title: "Operations: deploy, back up, restore, update | Pairlist",
		description: "Step-by-step procedures for a Pairlist server: deployment scripts, nginx, daily backups, recovery into a fresh project and Cloudflare operations.",
		source: operations,
	},
	troubleshooting: {
		name: "Troubleshooting",
		title: "Troubleshooting a self-hosted Pairlist server | Pairlist",
		description: "Answers for common problems with Pairlist: ports in use, certificates, sign-in, reminders that do not arrive and errors on Cloudflare Workers.",
		source: troubleshooting,
	},
} satisfies Partial<Record<Page, object>>;
export type Doc = keyof typeof docs;

// The same anchors as on GitHub, so links between the files keep working.
const slug = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^\p{L}\p{N}\s_-]/gu, "")
		.replaceAll(" ", "-");

function address(href: string) {
	if (/^(https?:|mailto:|#)/.test(href)) return href;
	const { pathname, hash } = new URL(href, "https://repository/docs/");
	const name = pathname.match(/^\/docs\/([\w-]+)\.md$/)?.[1];
	if (name && name in docs) return routes[name as Doc].en + hash;
	return `${repository}/blob/main${pathname}${hash}`;
}

/** The HTML of a page without its first heading, and the headings of its chapters. */
export function render(doc: Doc) {
	const chapters: { id: string; title: string }[] = [];
	let heading = "";
	const marked = new Marked({
		renderer: {
			heading({ tokens, depth, text }) {
				const html = this.parser.parseInline(tokens);
				const title = text.replace(/`/g, "");
				if (depth === 1) {
					heading = title;
					return "";
				}
				const id = slug(title);
				if (depth === 2) chapters.push({ id, title });
				return `<h${depth} id="${id}">${html}</h${depth}>\n`;
			},
			link({ href, title, tokens }) {
				const hint = title ? ` title="${title}"` : "";
				return `<a href="${address(href)}"${hint}>${this.parser.parseInline(tokens)}</a>`;
			},
			table(token) {
				const row = (cells: { tokens: typeof token.header[number]["tokens"] }[], tag: string) =>
					`<tr>${cells.map((cell) => `<${tag}>${this.parser.parseInline(cell.tokens)}</${tag}>`).join("")}</tr>`;
				// Wide tables scroll inside the page, so the wrapper has to be reachable by keyboard.
				return `<div class="scroll" tabindex="0"><table><thead>${row(token.header, "th")}</thead><tbody>${token.rows
					.map((cells) => row(cells, "td"))
					.join("")}</tbody></table></div>\n`;
			},
		},
	});
	const html = marked.parse(docs[doc].source, { async: false });
	return { heading, chapters, html };
}
