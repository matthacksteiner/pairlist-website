import { foreign, routes, to, type Lang, type Page } from "./routes";
import { releases, repository } from "./release";

const external: Record<string, string> = {
	repository,
	releases,
	issues: repository + "/issues",
	security: repository + "/blob/main/SECURITY.md",
	deploy: "https://deploy.workers.cloudflare.com/?url=" + repository,
};
const short: Record<string, Page> = { guide: "user-guide", config: "configuration", trouble: "troubleshooting" };

/** Turns "{android}the app{/}" in a text into a link, to a page of this site or to one of the addresses above. */
export function links(html: string, lang: Lang) {
	return html.replace(/\{([\w-]+)\}(.*?)\{\/\}/g, (_, name, label) => {
		if (external[name]) return `<a href="${external[name]}">${label}</a>`;
		const page = short[name] ?? (name as Page);
		if (!(page in routes)) throw new Error("Unknown link in a text: " + name);
		const hreflang = foreign(page, lang);
		return `<a href="${to(page, lang)}"${hreflang ? ` hreflang="${hreflang}"` : ""}>${label}</a>`;
	});
}
