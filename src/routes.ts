export const languages = {
	en: "English",
	de: "Deutsch",
	fr: "Français",
	es: "Español",
	it: "Italiano",
	nl: "Nederlands",
};
export type Lang = keyof typeof languages;

// Every page with its address in each language it exists in. Canonical links, hreflang, the language switcher and the
// sitemap all come from here.
export const routes = {
	home: { en: "/", de: "/de/", fr: "/fr/", es: "/es/", it: "/it/", nl: "/nl/" },
	shared: {
		en: "/shared-to-do-list/",
		de: "/de/gemeinsame-to-do-liste/",
		fr: "/fr/to-do-list-partagee/",
		es: "/es/app-tareas-del-hogar/",
		it: "/it/to-do-list-condivisa/",
		nl: "/nl/gedeelde-to-do-lijst/",
	},
	android: {
		en: "/android/",
		de: "/de/android/",
		fr: "/fr/android/",
		es: "/es/android/",
		it: "/it/android/",
		nl: "/nl/android/",
	},
	hosting: { en: "/self-hosted/", de: "/de/self-hosted/" },
	import: { en: "/import-from-todoist/", de: "/de/import-aus-todoist/" },
	places: { en: "/guides/location-reminders-android/", de: "/de/ratgeber/standort-erinnerungen-android/" },
	about: { en: "/about/", de: "/de/ueber-pairlist/" },
	privacy: { en: "/privacy/", de: "/de/datenschutz/" },
	imprint: { en: "/imprint/", de: "/de/impressum/" },
	demo: { en: "/demo/", de: "/de/demo/", fr: "/fr/demo/", es: "/es/demo/", it: "/it/demo/", nl: "/nl/demo/" },
	docs: { en: "/docs/" },
	"user-guide": { en: "/docs/user-guide/" },
	configuration: { en: "/docs/configuration/" },
	operations: { en: "/docs/operations/" },
	troubleshooting: { en: "/docs/troubleshooting/" },
} satisfies Record<string, { en: string } & Partial<Record<Lang, string>>>;
export type Page = keyof typeof routes;

/** Pages search engines should leave out: the demo is an app, not something to read, the imprint has a home address. */
export const hidden: Page[] = ["demo", "imprint"];

/** The address of a page in this language, otherwise in English. */
export function to(page: Page, lang: Lang) {
	const paths: Partial<Record<Lang, string>> = routes[page];
	return paths[lang] ?? routes[page].en;
}

/** The hreflang of a link that leaves the language of the page. */
export function foreign(page: Page, lang: Lang) {
	return lang in routes[page] ? undefined : "en";
}

/** The static paths of these pages in all their languages, for a route file with the parameter `name`. */
export function paths<P extends Page>(name: string, pages: P[]) {
	return pages.flatMap((page) =>
		(Object.entries(routes[page]) as [Lang, string][]).map(([lang, path]) => ({
			params: { [name]: path.slice(1, -1) || undefined },
			props: { page, lang },
		})),
	);
}
