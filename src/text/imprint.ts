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

const fr: typeof en = {
	title: "Mentions légales | Pairlist",
	description: "Qui est responsable de pairlist.app et comment prendre contact.",
	h1: "Mentions légales",
	lead: "Informations au titre du § 5 de la loi autrichienne sur le commerce électronique (E-Commerce-Gesetz) et du § 25 de la loi autrichienne sur les médias (Mediengesetz).",
	sections: [
		{
			title: "Responsable de ce site web",
			html: `<p>Matthias Hacksteiner<br>Innstraße 111a<br>6020 Innsbruck<br>Autriche</p><p><a href="mailto:contact@matthiashacksteiner.net">contact@matthiashacksteiner.net</a></p>`,
		},
		{
			title: "Objet du site web",
			html: `<p>pairlist.app présente Pairlist, une to-do list gratuite et open source, et explique comment l’utiliser et l’héberger.</p>`,
		},
		{
			title: "Questions sur l’application",
			html: `<p>Pour les bugs et les idées, {issues}ouvrez une issue sur GitHub{/}. Le code se trouve dans {repository}le dépôt{/}, sous licence MIT.</p>`,
		},
	],
};

const es: typeof en = {
	title: "Aviso legal | Pairlist",
	description: "Quién es responsable de pairlist.app y cómo ponerse en contacto.",
	h1: "Aviso legal",
	lead: "Información conforme al § 5 de la Ley austriaca de Comercio Electrónico (E-Commerce-Gesetz) y al § 25 de la Ley austriaca de Medios de Comunicación (Mediengesetz).",
	sections: [
		{
			title: "Responsable de esta web",
			html: `<p>Matthias Hacksteiner<br>Innstraße 111a<br>6020 Innsbruck<br>Austria</p><p><a href="mailto:contact@matthiashacksteiner.net">contact@matthiashacksteiner.net</a></p>`,
		},
		{
			title: "Finalidad de la web",
			html: `<p>pairlist.app presenta Pairlist, una lista de tareas gratuita y open source, y explica cómo usarla y alojarla.</p>`,
		},
		{
			title: "Preguntas sobre la app",
			html: `<p>Para errores e ideas, {issues}abre una incidencia en GitHub{/}. El código está en {repository}el repositorio{/} bajo licencia MIT.</p>`,
		},
	],
};

const it: typeof en = {
	title: "Note legali | Pairlist",
	description: "Chi è responsabile di pairlist.app e come mettersi in contatto.",
	h1: "Note legali",
	lead: "Informazioni ai sensi del § 5 della legge austriaca sul commercio elettronico (E-Commerce-Gesetz) e del § 25 della legge austriaca sui media (Mediengesetz).",
	sections: [
		{
			title: "Responsabile di questo sito",
			html: `<p>Matthias Hacksteiner<br>Innstraße 111a<br>6020 Innsbruck<br>Austria</p><p><a href="mailto:contact@matthiashacksteiner.net">contact@matthiashacksteiner.net</a></p>`,
		},
		{
			title: "Scopo del sito",
			html: `<p>pairlist.app presenta Pairlist, una to-do list gratuita e open source, e spiega come usarla e ospitarla.</p>`,
		},
		{
			title: "Domande sull’app",
			html: `<p>Per bug e idee, {issues}apri una issue su GitHub{/}. Il codice si trova nel {repository}repository{/}, con licenza MIT.</p>`,
		},
	],
};

const nl: typeof en = {
	title: "Colofon | Pairlist",
	description: "Wie verantwoordelijk is voor pairlist.app en hoe je contact opneemt.",
	h1: "Colofon",
	lead: "Informatie volgens § 5 van het Oostenrijkse E-Commerce-Gesetz (wet inzake elektronische handel) en § 25 van het Oostenrijkse Mediengesetz (mediawet).",
	sections: [
		{
			title: "Verantwoordelijk voor deze website",
			html: `<p>Matthias Hacksteiner<br>Innstraße 111a<br>6020 Innsbruck<br>Oostenrijk</p><p><a href="mailto:contact@matthiashacksteiner.net">contact@matthiashacksteiner.net</a></p>`,
		},
		{
			title: "Doel van de website",
			html: `<p>pairlist.app presenteert Pairlist, een gratis opensource-to-do-lijst, en legt uit hoe je die gebruikt en host.</p>`,
		},
		{
			title: "Vragen over de app",
			html: `<p>Heb je een bug of een idee? {issues}Open een issue op GitHub{/}. De code staat onder de MIT-licentie in {repository}de repository{/}.</p>`,
		},
	],
};

export default { en, de, fr, es, it, nl };
