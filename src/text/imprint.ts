// {issues} and {repository} in the texts become links.
const en = {
	title: "Imprint | Pairlist",
	description: "Who is responsible for pairlist.app and how to get in touch.",
	h1: "Imprint",
	lead: "Information under section 5 of the Austrian E-Commerce Act and section 25 of the Austrian Media Act.",
	sections: [
		{
			title: "Responsible for this website",
			html: `<p>Matthias Hacksteiner<br>Innstraße 111a<br>6020 Innsbruck<br>Austria</p><p><a href="mailto:contact@matthiashacksteiner.net">contact@matthiashacksteiner.net</a></p>`,
		},
		{
			title: "Purpose of the website",
			html: `<p>pairlist.app presents Pairlist, a free and open-source to-do list, and explains how to use and host it.</p>`,
		},
		{
			title: "Questions about the app",
			html: `<p>For bugs and ideas, {issues}open an issue on GitHub{/}. The code is in {repository}the repository{/} under the MIT licence.</p>`,
		},
	],
};

const de: typeof en = {
	title: "Impressum | Pairlist",
	description: "Wer für pairlist.app verantwortlich ist und wie du Kontakt aufnimmst.",
	h1: "Impressum",
	lead: "Angaben nach § 5 E-Commerce-Gesetz und § 25 Mediengesetz (Österreich).",
	sections: [
		{
			title: "Verantwortlich für diese Website",
			html: `<p>Matthias Hacksteiner<br>Innstraße 111a<br>6020 Innsbruck<br>Österreich</p><p><a href="mailto:contact@matthiashacksteiner.net">contact@matthiashacksteiner.net</a></p>`,
		},
		{
			title: "Zweck der Website",
			html: `<p>pairlist.app stellt Pairlist vor, eine kostenlose Open-Source-To-do-Liste, und erklärt, wie man sie nutzt und selbst hostet.</p>`,
		},
		{
			title: "Fragen zur App",
			html: `<p>Fehler und Ideen meldest du am besten als {issues}Issue auf GitHub{/}. Der Code liegt unter der MIT-Lizenz im {repository}Repository{/}.</p>`,
		},
	],
};

export default { en, de };
