// {repository}, {issues}, {security} and {imprint} in the texts become links.
const en = {
	title: "About Pairlist, the open-source household to-do list",
	description:
		"Why Pairlist exists, who builds it, how it is paid for and what it deliberately leaves out. An independent open-source project under the MIT licence.",
	h1: "About Pairlist",
	lead: "Pairlist is a to-do list for people who share a home. It is an independent open-source project, not a company.",
	sections: [
		{
			title: "What it is for",
			html: `<p>A household needs a list everyone can add to, and everyone needs a list nobody else sees. Pairlist puts both into one app and keeps the data with the people it belongs to: on their phone, on their server or in their own Cloudflare account.</p>
<p>It is deliberately small and made for a couple, a family or flatmates. For companies and large teams there are better tools.</p>`,
		},
		{
			title: "Who builds it",
			html: `<p>Pairlist is developed by <a href="https://matthiashacksteiner.net/uber-mich">Matthias Hacksteiner</a>, a designer and developer from Innsbruck in Austria. Every change, every release and every known bug is publicly documented in {repository}the repository{/}.</p>`,
		},
		{
			title: "How it is paid for",
			html: `<p>It is not for sale. There is no paid plan, no advertising and no data to sell, because the project does not run a server with your lists on it. If you use voice input, you pay the speech service you chose directly.</p>
<p>The MIT licence lets you use, change and pass on the code. If the project ever stops, your installation keeps running.</p>`,
		},
		{
			title: "Contact",
			html: `<p>For questions, bug reports and ideas, {issues}open an issue on GitHub{/}. Please report security problems privately, as described in {security}the security policy{/}. An email address is in the {imprint}imprint{/}.</p>`,
		},
	],
};

const de: typeof en = {
	title: "Über Pairlist, die Open-Source-To-do-Liste für zu Hause",
	description:
		"Warum es Pairlist gibt, wer es entwickelt, wie es sich finanziert und was es bewusst weglässt. Ein unabhängiges Open-Source-Projekt mit MIT-Lizenz.",
	h1: "Über Pairlist",
	lead: "Pairlist ist eine To-do-Liste für Menschen, die zusammen wohnen. Dahinter steht ein unabhängiges Open-Source-Projekt, keine Firma.",
	sections: [
		{
			title: "Wofür es da ist",
			html: `<p>Ein Haushalt braucht eine Liste, in die alle schreiben können, und jede Person eine, die sonst niemand sieht. Pairlist bringt beides in eine App und lässt die Daten dort, wo sie hingehören: auf dem eigenen Handy, dem eigenen Server oder im eigenen Cloudflare-Konto.</p>
<p>Es ist absichtlich klein und für Paare, Familien und WGs gemacht. Für Firmen und große Teams gibt es bessere Werkzeuge.</p>`,
		},
		{
			title: "Wer es entwickelt",
			html: `<p>Pairlist entwickelt <a href="https://matthiashacksteiner.net/uber-mich">Matthias Hacksteiner</a>, Designer und Entwickler aus Innsbruck. Jede Änderung, jede Version und jeder bekannte Fehler steht öffentlich im {repository}Repository{/}.</p>`,
		},
		{
			title: "Wie es sich finanziert",
			html: `<p>Gar nicht. Pairlist kostet nichts und zeigt keine Werbung. Daten zum Verkaufen fallen nicht an, denn deine Listen liegen nie auf einem Server des Projekts. Nutzt du die Spracheingabe, zahlst du direkt an den Sprachdienst, den du gewählt hast.</p>
<p>Mit der MIT-Lizenz darfst du den Code nutzen, ändern und weitergeben. Sollte das Projekt einmal enden, läuft deine Installation weiter.</p>`,
		},
		{
			title: "Kontakt",
			html: `<p>Fragen, Fehler und Ideen kannst du als {issues}Issue auf GitHub{/} eintragen. Sicherheitslücken melde bitte vertraulich, wie in der {security}Security Policy (Englisch){/} beschrieben. Eine E-Mail-Adresse steht im {imprint}Impressum{/}.</p>`,
		},
	],
};

export default { en, de };
