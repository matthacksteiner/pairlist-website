import { createHash } from "node:crypto";
import { Marked } from "marked";
import { repository } from "./release";
import { to, type Lang, type Page } from "./routes";

export const docs = ["user-guide", "configuration", "operations", "troubleshooting"] as const satisfies Page[];
export type Doc = (typeof docs)[number];

// The documentation is written in English in the repository of the app. Its translations are in src/docs. The first
// line of a translation names the English version it was made from, so a page can tell that it has fallen behind.
const originals = import.meta.glob<string>("../.app/docs/*.md", { query: "?raw", import: "default", eager: true });
const translations = import.meta.glob<string>("./docs/*/*.md", { query: "?raw", import: "default", eager: true });
const version = (text: string) => createHash("sha256").update(text).digest("hex").slice(0, 12);

// The same anchors as on GitHub, so links between the files keep working.
const slug = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^\p{L}\p{N}\s_-]/gu, "")
		.replaceAll(" ", "-");

function address(href: string, lang: Lang) {
	if (/^(https?:|mailto:|#)/.test(href)) return href;
	const { pathname, hash } = new URL(href, "https://repository/docs/");
	const name = pathname.match(/^\/docs\/([\w-]+)\.md$/)?.[1];
	if (docs.includes(name as Doc)) return to(name as Doc, lang) + hash;
	return `${repository}/blob/main${pathname}${hash}`;
}

/**
 * The HTML of a page without its first heading, the headings of its chapters, the address of its source and whether it
 * is a translation of an older version.
 */
export function render(doc: Doc, lang: Lang) {
	const original = originals[`../.app/docs/${doc}.md`];
	const [, made, translation] = translations[`./docs/${lang}/${doc}.md`]?.match(/^<!-- ([0-9a-f]+) -->\n+([^]*)$/) ?? [];
	if (lang !== "en" && !translation) throw new Error(`src/docs/${lang}/${doc}.md is missing or does not name its version`);
	const outdated = lang !== "en" && made !== version(original);
	if (outdated) console.warn(`src/docs/${lang}/${doc}.md is older than the English version ${version(original)}`);
	const file = lang === "en" ? `${repository}/blob/main/docs/${doc}.md` : `${repository}-website/blob/main/src/docs/${lang}/${doc}.md`;

	const chapters: { id: string; title: string }[] = [];
	let heading = "";
	const marked = new Marked({
		renderer: {
			heading({ tokens, depth, text }) {
				// Translated headings carry the English anchor, "## Konten {#accounts}", so links work in every language.
				const anchor = / \{#([\w-]+)\}$/;
				const html = this.parser.parseInline(tokens).replace(anchor, "");
				const title = text.replace(/`/g, "").replace(anchor, "");
				if (depth === 1) {
					heading = title;
					return "";
				}
				const id = text.match(anchor)?.[1] ?? slug(title);
				if (depth === 2) chapters.push({ id, title });
				return `<h${depth} id="${id}">${html}</h${depth}>\n`;
			},
			link({ href, title, tokens }) {
				const hint = title ? ` title="${title}"` : "";
				return `<a href="${address(href, lang)}"${hint}>${this.parser.parseInline(tokens)}</a>`;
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
	const html = marked.parse(translation ?? original, { async: false });
	return { heading, chapters, html, file, outdated };
}
