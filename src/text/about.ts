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

const fr: typeof en = {
	title: "À propos de Pairlist, la to-do list open source du foyer",
	description:
		"Pourquoi Pairlist existe, qui le développe, comment il est financé et ce qu’il laisse volontairement de côté. Projet open source indépendant, licence MIT.",
	h1: "À propos de Pairlist",
	lead: "Pairlist est une to-do list pour les personnes qui vivent sous le même toit. C’est un projet open source indépendant, pas une entreprise.",
	sections: [
		{
			title: "À quoi il sert",
			html: `<p>Un foyer a besoin d’une liste que tout le monde peut compléter, et chacun a besoin d’une liste que personne d’autre ne voit. Pairlist réunit les deux dans une seule application et laisse les données aux personnes à qui elles appartiennent : sur leur téléphone, sur leur serveur ou dans leur propre compte Cloudflare.</p>
<p>Pairlist reste volontairement simple et s’adresse aux couples, aux familles et aux colocataires. Pour les entreprises et les grandes équipes, il existe de meilleurs outils.</p>`,
		},
		{
			title: "Qui le développe",
			html: `<p>Pairlist est développé par <a href="https://matthiashacksteiner.net/uber-mich">Matthias Hacksteiner</a> (design et développement), à Innsbruck, en Autriche. Chaque modification, chaque version et chaque bug connu sont documentés publiquement dans {repository}le dépôt{/}.</p>`,
		},
		{
			title: "Comment il est financé",
			html: `<p>Pairlist n’est pas à vendre. Il n’y a ni offre payante, ni publicité, ni données à vendre, car le projet n’héberge vos listes sur aucun serveur. Si vous utilisez la saisie vocale, vous payez directement le service vocal que vous avez choisi.</p>
<p>La licence MIT vous permet d’utiliser, de modifier et de transmettre le code. Si le projet s’arrête un jour, votre installation continue de fonctionner.</p>`,
		},
		{
			title: "Contact",
			html: `<p>Pour les questions, les signalements de bugs et les idées, {issues}ouvrez une issue sur GitHub{/}. Signalez les problèmes de sécurité en privé, comme le décrit {security}la politique de sécurité (en anglais){/}. Une adresse e-mail figure dans les {imprint}mentions légales{/}.</p>`,
		},
	],
};

const es: typeof en = {
	title: "Sobre Pairlist, la lista de tareas open source para casa",
	description:
		"Por qué existe Pairlist, quién lo desarrolla, cómo se financia y qué deja fuera a propósito. Un proyecto open source independiente con licencia MIT.",
	h1: "Sobre Pairlist",
	lead: "Pairlist es una lista de tareas para personas que comparten casa. Es un proyecto open source independiente, no una empresa.",
	sections: [
		{
			title: "Para qué sirve",
			html: `<p>En una casa hace falta una lista en la que todos puedan apuntar tareas, y cada persona necesita una que nadie más vea. Pairlist reúne las dos en una app y deja los datos en manos de sus dueños: en su teléfono, en su servidor o en su propia cuenta de Cloudflare.</p>
<p>Es pequeño a propósito y está pensado para una pareja, una familia o compañeros de piso. Para empresas y equipos grandes hay herramientas mejores.</p>`,
		},
		{
			title: "Quién lo desarrolla",
			html: `<p>Pairlist es obra de <a href="https://matthiashacksteiner.net/uber-mich">Matthias Hacksteiner</a>, que se dedica al diseño y al desarrollo en Innsbruck, Austria. Cada cambio, cada versión y cada error conocido están documentados públicamente en {repository}el repositorio{/}.</p>`,
		},
		{
			title: "Cómo se financia",
			html: `<p>No está a la venta. No hay plan de pago, ni publicidad, ni datos que vender, porque el proyecto no tiene ningún servidor con tus listas. Si usas la entrada por voz, pagas directamente al servicio de voz que hayas elegido.</p>
<p>La licencia MIT te permite usar, modificar y distribuir el código. Si el proyecto se detiene algún día, tu instalación sigue funcionando.</p>`,
		},
		{
			title: "Contacto",
			html: `<p>Para preguntas, errores e ideas, {issues}abre una incidencia en GitHub{/}. Comunica los problemas de seguridad en privado, como se describe en {security}la política de seguridad (en inglés){/}. Hay una dirección de correo electrónico en el {imprint}aviso legal{/}.</p>`,
		},
	],
};

const it: typeof en = {
	title: "Pairlist, la to-do list open source per la casa",
	description:
		"Perché esiste Pairlist, chi la sviluppa, come si finanzia e cosa lascia fuori di proposito. Un progetto open source indipendente con licenza MIT.",
	h1: "Informazioni su Pairlist",
	lead: "Pairlist è una to-do list per persone che condividono una casa. È un progetto open source indipendente, non un’azienda.",
	sections: [
		{
			title: "A che cosa serve",
			html: `<p>In una casa serve una lista a cui tutti possano aggiungere qualcosa, e a ognuno serve una lista che nessun altro veda. Pairlist riunisce entrambe in un’app e lascia i dati alle persone a cui appartengono: sul loro telefono, sul loro server o nel loro account Cloudflare.</p>
<p>È volutamente piccola, pensata per una coppia, una famiglia o dei coinquilini. Per aziende e team numerosi esistono strumenti migliori.</p>`,
		},
		{
			title: "Chi la sviluppa",
			html: `<p>Pairlist è sviluppata da <a href="https://matthiashacksteiner.net/uber-mich">Matthias Hacksteiner</a>, che si occupa di design e sviluppo a Innsbruck, in Austria. Ogni modifica, ogni versione e ogni bug noto sono documentati pubblicamente nel {repository}repository{/}.</p>`,
		},
		{
			title: "Come si finanzia",
			html: `<p>Non è in vendita. Non ci sono piani a pagamento, pubblicità né dati da vendere, perché il progetto non gestisce alcun server con le tue liste. Se usi l’input vocale, paghi direttamente il servizio vocale che hai scelto.</p>
<p>La licenza MIT permette di usare, modificare e ridistribuire il codice. Se il progetto si dovesse fermare, la tua installazione continuerebbe a funzionare.</p>`,
		},
		{
			title: "Contatti",
			html: `<p>Per domande, segnalazioni di bug e idee, {issues}apri una issue su GitHub{/}. Segnala i problemi di sicurezza in privato, come descritto nella {security}politica di sicurezza (in inglese){/}. Un indirizzo e-mail si trova nelle {imprint}note legali{/}.</p>`,
		},
	],
};

const nl: typeof en = {
	title: "Over Pairlist, de opensource-to-do-lijst voor thuis",
	description:
		"Waarom Pairlist bestaat, wie het bouwt, hoe het wordt betaald en wat het bewust weglaat. Een onafhankelijk opensourceproject met MIT-licentie.",
	h1: "Over Pairlist",
	lead: "Pairlist is een to-do-lijst voor mensen die samenwonen. Het is een onafhankelijk opensourceproject, geen bedrijf.",
	sections: [
		{
			title: "Waar het voor is",
			html: `<p>Een huishouden heeft een lijst nodig waar iedereen iets aan kan toevoegen, en iedereen heeft een lijst nodig die niemand anders ziet. Pairlist brengt beide samen in één app en laat de gegevens bij de mensen van wie ze zijn: op hun telefoon, op hun server of in hun eigen Cloudflare-account.</p>
<p>Het is bewust klein gehouden en gemaakt voor een stel, een gezin of huisgenoten. Voor bedrijven en grote teams zijn er betere tools.</p>`,
		},
		{
			title: "Wie het bouwt",
			html: `<p>Pairlist wordt ontwikkeld door <a href="https://matthiashacksteiner.net/uber-mich">Matthias Hacksteiner</a>, designer en developer uit Innsbruck in Oostenrijk. Elke wijziging, elke versie en elke bekende bug is openbaar vastgelegd in {repository}de repository{/}.</p>`,
		},
		{
			title: "Hoe het wordt betaald",
			html: `<p>Het is niet te koop. Er is geen betaald abonnement, geen reclame en er zijn geen gegevens om te verkopen, want het project draait geen server met jouw lijsten erop. Gebruik je spraakinvoer, dan betaal je rechtstreeks aan de spraakdienst die je hebt gekozen.</p>
<p>Met de MIT-licentie mag je de code gebruiken, wijzigen en doorgeven. Stopt het project ooit, dan blijft jouw installatie draaien.</p>`,
		},
		{
			title: "Contact",
			html: `<p>Heb je vragen, een bug of een idee? {issues}Open een issue op GitHub{/}. Meld beveiligingsproblemen vertrouwelijk, zoals beschreven in {security}het beveiligingsbeleid (in het Engels){/}. Een e-mailadres staat in het {imprint}colofon{/}.</p>`,
		},
	],
};

export default { en, de, fr, es, it, nl };
