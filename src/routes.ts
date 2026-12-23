export const languages = {
	en: "English",
	de: "Deutsch",
	fr: "Français",
	es: "Español",
	it: "Italiano",
	nl: "Nederlands",
};
export type Lang = keyof typeof languages;

// Every page with its address in each language. Canonical links, hreflang, the language switcher and the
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
	hosting: {
		en: "/self-hosted/",
		de: "/de/self-hosted/",
		fr: "/fr/auto-hebergement/",
		es: "/es/servidor-propio/",
		it: "/it/self-hosted/",
		nl: "/nl/zelf-hosten/",
	},
	import: {
		en: "/import-from-todoist/",
		de: "/de/import-aus-todoist/",
		fr: "/fr/importer-depuis-todoist/",
		es: "/es/importar-desde-todoist/",
		it: "/it/importare-da-todoist/",
		nl: "/nl/importeren-uit-todoist/",
	},
	places: {
		en: "/guides/location-reminders-android/",
		de: "/de/ratgeber/standort-erinnerungen-android/",
		fr: "/fr/guides/rappels-localisation-android/",
		es: "/es/guias/recordatorios-ubicacion-android/",
		it: "/it/guide/promemoria-posizione-android/",
		nl: "/nl/gidsen/locatieherinneringen-android/",
	},
	about: {
		en: "/about/",
		de: "/de/ueber-pairlist/",
		fr: "/fr/a-propos/",
		es: "/es/acerca-de/",
		it: "/it/informazioni/",
		nl: "/nl/over-pairlist/",
	},
	privacy: {
		en: "/privacy/",
		de: "/de/datenschutz/",
		fr: "/fr/confidentialite/",
		es: "/es/privacidad/",
		it: "/it/privacy/",
		nl: "/nl/privacy/",
	},
	imprint: {
		en: "/imprint/",
		de: "/de/impressum/",
		fr: "/fr/mentions-legales/",
		es: "/es/aviso-legal/",
		it: "/it/note-legali/",
		nl: "/nl/colofon/",
	},
	demo: { en: "/demo/", de: "/de/demo/", fr: "/fr/demo/", es: "/es/demo/", it: "/it/demo/", nl: "/nl/demo/" },
	docs: {
		en: "/docs/",
		de: "/de/docs/",
		fr: "/fr/docs/",
		es: "/es/docs/",
		it: "/it/docs/",
		nl: "/nl/docs/",
	},
	"user-guide": {
		en: "/docs/user-guide/",
		de: "/de/docs/user-guide/",
		fr: "/fr/docs/user-guide/",
		es: "/es/docs/user-guide/",
		it: "/it/docs/user-guide/",
		nl: "/nl/docs/user-guide/",
	},
	configuration: {
		en: "/docs/configuration/",
		de: "/de/docs/configuration/",
		fr: "/fr/docs/configuration/",
		es: "/es/docs/configuration/",
		it: "/it/docs/configuration/",
		nl: "/nl/docs/configuration/",
	},
	operations: {
		en: "/docs/operations/",
		de: "/de/docs/operations/",
		fr: "/fr/docs/operations/",
		es: "/es/docs/operations/",
		it: "/it/docs/operations/",
		nl: "/nl/docs/operations/",
	},
	troubleshooting: {
		en: "/docs/troubleshooting/",
		de: "/de/docs/troubleshooting/",
		fr: "/fr/docs/troubleshooting/",
		es: "/es/docs/troubleshooting/",
		it: "/it/docs/troubleshooting/",
		nl: "/nl/docs/troubleshooting/",
	},
} satisfies Record<string, Record<Lang, string>>;
export type Page = keyof typeof routes;

/** Pages search engines should leave out: the demo is an app, not something to read, the imprint has a home address. */
export const hidden: Page[] = ["demo", "imprint"];

export const to = (page: Page, lang: Lang) => routes[page][lang];

/** The static paths of these pages in all languages, for a route file with the parameter `name`. */
export function paths<P extends Page>(name: string, pages: P[]) {
	return pages.flatMap((page) =>
		(Object.entries(routes[page]) as [Lang, string][]).map(([lang, path]) => ({
			params: { [name]: path.slice(1, -1) || undefined },
			props: { page, lang },
		})),
	);
}
