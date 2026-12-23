// {security} and {imprint} in the texts become links.
const en = {
	title: "Privacy: what this website and Pairlist store | Pairlist",
	description:
		"This website sets no cookies and has no analytics. Your tasks stay on your phone, your server or in your Cloudflare account. The details in plain English.",
	h1: "Privacy",
	lead: "This website sets no cookies and does not count visitors. Your tasks never reach the makers of Pairlist.",
	sections: [
		{
			title: "This website",
			html: `<p>pairlist.app is hosted by Cloudflare. When you open a page, Cloudflare processes your IP address, the address of the page and details about your browser, to deliver the page and to fend off attacks. That is technically necessary. <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</a></p>
<p>There are no analytics, no advertising and no embedded content from other companies. Fonts and images come from this website. Links to GitHub and Cloudflare lead to their websites, where their rules apply.</p>`,
		},
		{
			title: "The demo",
			html: `<p>The demo runs entirely in your browser. What you type is kept in the memory of the tab and in its session storage, and is not sent anywhere. Reloading the page resets the demo; closing the tab removes everything. If you set up a speech service in the demo, recordings go to that service.</p>`,
		},
		{
			title: "The app on your phone",
			html: `<p>Without a server, your tasks are stored on the phone. If Android backup is on, Android can save them to your Google account. The app contacts external services only in the following cases:</p>
<ul><li><b>GitHub</b>, at most once a day, to look for a new version. You can turn it off.</li><li><b>Google Play services</b>, if you set location reminders. Your position is not sent to the Pairlist server.</li><li><b>Android’s address search</b>, usually Google’s, when you search for a place.</li><li><b>Your speech service</b>, if you set one up for voice input.</li></ul>`,
		},
		{
			title: "A Pairlist server",
			html: `<p>Whoever runs a Pairlist server is responsible for the data on it and can access it. The project has no access to any of these servers and receives no statistics from them. On Cloudflare, the data is in the account of the person who set it up. What exactly is stored and for how long is described in {security}the security model{/}.</p>`,
		},
		{
			title: "Who is responsible, and your rights",
			html: `<p>Matthias Hacksteiner is responsible for this website. The postal and email addresses are in the {imprint}imprint{/}. The basis for processing the connection data is the legitimate interest in delivering the site and keeping it secure (Art. 6(1)(f) GDPR).</p>
<p>You can ask to access, correct or delete your data, request that its processing be restricted, or object to its processing. You can also complain to a data protection authority. In Austria, this is the <a href="https://www.dsb.gv.at/">Datenschutzbehörde</a>.</p>`,
		},
	],
};

const de: typeof en = {
	title: "Datenschutz: was Website und App speichern | Pairlist",
	description:
		"Diese Website setzt keine Cookies und zählt keine Besuche. Deine Aufgaben bleiben auf deinem Handy, deinem Server oder in deinem Cloudflare-Konto.",
	h1: "Datenschutz",
	lead: "Diese Website setzt keine Cookies und zählt keine Besuche. Deine Aufgaben bekommt der Entwickler von Pairlist nie zu sehen.",
	sections: [
		{
			title: "Diese Website",
			html: `<p>pairlist.app liegt bei Cloudflare. Rufst du eine Seite auf, verarbeitet Cloudflare deine IP-Adresse, die Adresse der Seite und Angaben zu deinem Browser, um die Seite auszuliefern und Angriffe abzuwehren. Das ist technisch notwendig. <a href="https://www.cloudflare.com/de-de/privacypolicy/">Datenschutzerklärung von Cloudflare</a></p>
<p>Statistik und Werbung gibt es hier nicht, und auch Inhalte anderer Firmen sind nicht eingebettet. Schriften und Bilder kommen von dieser Website. Links zu GitHub und Cloudflare führen auf andere Websites, und dort gelten deren Regeln.</p>`,
		},
		{
			title: "Die Demo",
			html: `<p>Die Demo läuft vollständig in deinem Browser. Was du eintippst, liegt im Speicher des Tabs und in dessen Session Storage und wird nirgendwohin gesendet. Beim Neuladen beginnt sie von vorn, beim Schließen des Tabs ist alles weg. Trägst du dort einen Sprachdienst ein, gehen Aufnahmen an diesen Dienst.</p>`,
		},
		{
			title: "Die App auf deinem Handy",
			html: `<p>Ohne Server liegen deine Aufgaben auf dem Handy. Ist das Android-Backup eingeschaltet, kann Android sie in deinem Google-Konto sichern. Verbindungen zu anderen Diensten baut die App nur in diesen Fällen auf:</p>
<ul><li><b>GitHub</b>, höchstens einmal am Tag, um nach einer neuen Version zu suchen. Das lässt sich abschalten.</li><li><b>Google-Play-Dienste</b>, wenn du Erinnerungen an Orten einrichtest. Deine Position geht nicht an den Pairlist-Server.</li><li><b>Die Adresssuche von Android</b>, meist von Google, wenn du einen Ort suchst.</li><li><b>Dein Sprachdienst</b>, falls du einen für die Spracheingabe einrichtest.</li></ul>`,
		},
		{
			title: "Ein Pairlist-Server",
			html: `<p>Wer einen Pairlist-Server betreibt, ist für die Daten darauf verantwortlich und kann auf sie zugreifen. Das Projekt hat keinen Zugang zu diesen Servern und bekommt keine Statistik von ihnen. Bei Cloudflare liegen die Daten im Konto der Person, die Pairlist eingerichtet hat. Was genau wie lange gespeichert wird, steht im {security}Sicherheitsmodell (Englisch){/}.</p>`,
		},
		{
			title: "Verantwortlicher und deine Rechte",
			html: `<p>Verantwortlich für diese Website ist Matthias Hacksteiner, Adresse und E-Mail stehen im {imprint}Impressum{/}. Grundlage für die Verarbeitung der Verbindungsdaten ist das berechtigte Interesse, die Website auszuliefern und zu schützen (Art. 6 Abs. 1 lit. f DSGVO).</p>
<p>Du kannst Auskunft über deine Daten verlangen, sie berichtigen, löschen oder einschränken lassen und der Verarbeitung widersprechen. Außerdem kannst du dich bei einer Datenschutzbehörde beschweren, in Österreich bei der <a href="https://www.dsb.gv.at/">Datenschutzbehörde</a>.</p>`,
		},
	],
};

export default { en, de };
