import type { APIRoute } from "astro";
import { hidden, routes, type Page } from "../routes";

export const prerender = false;
export const GET: APIRoute = ({ site, url }) => {
	const pages = (Object.keys(routes) as Page[]).filter((page) => !hidden.includes(page));
	const entries = pages.flatMap((page) =>
		Object.values(routes[page]).map((path) => `	<url><loc>${new URL(path, site ?? url)}</loc></url>\n`),
	);
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("")}</urlset>`,
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
};
