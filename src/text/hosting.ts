// {config}, {operations}, {trouble}, {security} and {deploy} in the texts become links.
const en = {
	title: "Self-hosted to-do list and task manager | Pairlist",
	description:
		"Run a shared to-do list on your own server with Docker, or on Cloudflare without a terminal. MIT licensed, one SQLite file, a web app and an Android app.",
	h1: "Run your own to-do list server",
	lead: "Pairlist is a small open-source task manager for a household: one Node process, one SQLite file, a web app and an Android app. Host it with Docker, or let Cloudflare run it.",
	docker: "Install with Docker",
	cloudflare: "Deploy to Cloudflare",
	choose: {
		title: "Docker or Cloudflare?",
		html: `<p>Both run the same code with the same features. If you already have a server at home or rent one, choose Docker. If not, Cloudflare is the shorter route.</p>`,
		head: ["", "Docker", "Cloudflare Workers"],
		rows: [
			["You need", "Linux server with about 1 GiB of RAM, Docker, a hostname, ports 80 and 443", "Free accounts at Cloudflare and GitHub"],
			["Terminal", "Yes", "No"],
			["Where your data is", "SQLite file on your server", "Durable Object in your Cloudflare account"],
			["HTTPS", "Caddy gets the certificate", "Included"],
			["Backups", "Daily verified snapshot, with the latest 14 kept", "Restore to any point in the last 30 days"],
			["Updates", "<code>git pull</code> and rebuild", "Merge the new version into your copy on GitHub"],
			["Cost", "Only your hosting", "Free plan with a daily request limit, or the paid plan"],
			["Speech service on your local network", "Possible", "Not possible"],
		],
	},
	steps: {
		cloudflare: {
			title: "Set it up on Cloudflare",
			lead: "Everything happens in the browser.",
			items: [
				["Deploy", `<p>The button copies Pairlist into your GitHub account and deploys it to your Cloudflare account. When it asks for <code>ADMIN_TOKEN</code>, choose a long password and save it in your password manager. This is your setup password.</p><p>{deploy}Deploy to Cloudflare{/}</p>`],
				["Create your account", `<p>Open the address Cloudflare shows for your Worker. Choose a username and a password and enter the setup password. Then save a recovery code from the account menu: there is no password reset by email.</p>`],
				["Invite your household", `<p>Select your username, choose <b>Invite partner</b> and send each person the address and a code of their own. Once they have signed up, open a project, choose <b>Share</b> and enter their usernames.</p>`],
			],
			after: `<p>If sign-in fails with error 1102, the free plan stopped the request because it used too much CPU time. The paid plan has a higher limit. {config}Plans, limits and your own domain{/}.</p>`,
		},
		docker: {
			title: "Install it with Docker Compose",
			lead: "Point a hostname such as tasks.example.org at your server first.",
			items: [
				["Get the code", `<pre><code>git clone https://github.com/matthacksteiner/pairlist.git
cd pairlist
cp .env.example .env</code></pre><p>Set <code>DOMAIN</code> in <code>.env</code> to your hostname, without https://.</p>`],
				["Start the containers", `<pre><code>docker compose up -d --build
docker compose ps</code></pre><p>After about a minute, <code>app</code> and <code>backup</code> are healthy and <code>proxy</code> is running.</p>`],
				["Create your account", `<pre><code>docker compose exec -T app node server/index.js invite</code></pre><p>Open your server’s address in a browser, select <b>Have an invitation? Create account</b> and enter the code within 24 hours. Then save a recovery code from the account menu.</p>`],
				["Invite your household", `<p>Select your username, choose <b>Invite partner</b> and send each person the address and a code of their own. Then use their usernames to share a project with them.</p>`],
			],
			after: `<p>Does nginx already use ports 80 and 443? {config}Put Pairlist behind it{/}. If something does not start, see {trouble}Troubleshooting{/}.</p>`,
		},
	},
	copy: { button: "Copy", copied: "Copied", selected: "Selected", status: "Command copied to clipboard", manual: "Command selected. Press Ctrl+C or Command+C to copy it." },
	diagram: { client: "Browser or Android app", server: "Your server, Docker Compose", parts: [["Caddy", "HTTPS"], ["App", "Node and SQLite"], ["Backup", "daily snapshot"]] },
	sections: [
		{
			id: "backups",
			title: "Backups and updates",
			html: `<p>With Docker, a separate container without network access writes a verified snapshot of the database every 24 hours. It is not encrypted and stays on the same server, so copy it somewhere else as well.</p>
<pre><code>docker compose exec -T backup node ops/backup.mjs once &&
git pull &&
docker compose up -d --build</code></pre>
<p>This takes a snapshot, fetches the new version and restarts. Update the server before the Android app. The first person to create an account sees a notice in the browser when an update is available; the server never updates itself. {operations}Restoring a backup, step by step{/}.</p>`,
		},
		{
			id: "security",
			title: "How it is secured",
			html: `<ul><li>New accounts need a one-time code. There is no open registration.</li><li>Passwords are hashed with scrypt. Sessions and codes are stored as hashes.</li><li>The containers run with a read-only file system and without Linux capabilities, except the one Caddy needs for its ports.</li><li>Pairlist sends no usage statistics. Once a day, while the first person to create an account is using the web app, the server reads the release notes on GitHub. You can turn that off.</li></ul>
<p>Pairlist is meant for people who trust each other, not for strangers on one server. Tasks are not end-to-end encrypted: whoever runs the server can read the database. {security}The full security model{/}.</p>`,
		},
		{
			id: "limits",
			title: "What Pairlist does not do",
			html: `<ul><li>No boards, no Gantt charts, no time tracking.</li><li>No CalDAV and no calendar sync with other apps.</li><li>No native iPhone app, but you can add Pairlist to the Home Screen in Safari.</li><li>No single sign-on and no password reset by email.</li><li>No files larger than 5 MiB.</li></ul><p>If you need these, another tool will suit you better.</p>`,
		},
		{
			id: "questions",
			title: "Common questions",
			html: `<h3>Does Pairlist support CalDAV?</h3><p>No. Apps such as Tasks.org or Thunderbird cannot connect to it. Tasks with a date appear in the calendar inside Pairlist. If you need CalDAV, choose a different server.</p>
<h3>What happens to our data if the project ends?</h3><p>Your server keeps running, because it does not depend on a server of the project. Only updates and security fixes would stop. The code is under the MIT License, so anyone may continue it.</p><p>With Docker, everything is in one SQLite file that you can copy and open with standard tools. On Cloudflare, the data is in your own account, but Pairlist has no export for it yet.</p>`,
		},
	],
	end: { title: "Look around before you install.", body: "The demo runs the real server code in your browser, with an example household. Nothing to install, nothing to clean up." },
};

const de: typeof en = {
	title: "To-do-Liste selbst hosten: Docker, Cloudflare | Pairlist",
	description:
		"Betreibe eine gemeinsame To-do-Liste auf deinem Server mit Docker oder bei Cloudflare ohne Terminal. MIT-Lizenz, SQLite, Web- und Android-App.",
	h1: "Deine To-do-Liste auf dem eigenen Server",
	lead: "Pairlist ist ein kleiner Open-Source-Aufgabenmanager für den Haushalt: ein Node-Prozess, eine SQLite-Datei, dazu Web-App und Android-App. Du hostest ihn mit Docker oder lässt ihn bei Cloudflare laufen.",
	docker: "Mit Docker installieren",
	cloudflare: "Bei Cloudflare einrichten",
	choose: {
		title: "Docker oder Cloudflare?",
		html: `<p>Auf beiden Wegen läuft derselbe Code mit denselben Funktionen. Hast du schon einen Server zu Hause oder gemietet, nimm Docker. Sonst ist Cloudflare der kürzere Weg.</p>`,
		head: ["", "Docker", "Cloudflare Workers"],
		rows: [
			["Du brauchst", "Linux-Server mit etwa 1 GiB RAM, Docker, einen Hostnamen, Ports 80 und 443", "Kostenlose Konten bei Cloudflare und GitHub"],
			["Terminal", "Ja", "Nein"],
			["Wo deine Daten liegen", "SQLite-Datei auf deinem Server", "Durable Object in deinem Cloudflare-Konto"],
			["HTTPS", "Caddy holt das Zertifikat", "Inklusive"],
			["Backups", "Täglich ein geprüfter Snapshot, die letzten 14 bleiben", "Zurück zu jedem Zeitpunkt der letzten 30 Tage"],
			["Updates", "<code>git pull</code> und neu bauen", "Neue Version in deine Kopie auf GitHub mergen"],
			["Kosten", "Dein Hosting", "Gratis-Tarif mit täglichem Request-Limit oder Bezahltarif"],
			["Sprachdienst im lokalen Netz", "Möglich", "Nicht möglich"],
		],
	},
	steps: {
		cloudflare: {
			title: "Bei Cloudflare einrichten",
			lead: "Du brauchst dafür nur den Browser.",
			items: [
				["Deployen", `<p>Der Button kopiert Pairlist in dein GitHub-Konto und deployt es in dein Cloudflare-Konto. Fragt Cloudflare nach <code>ADMIN_TOKEN</code>, wähle ein langes Passwort und speichere es im Passwortmanager. Das ist dein Einrichtungspasswort.</p><p>{deploy}Deploy to Cloudflare{/}</p>`],
				["Konto anlegen", `<p>Öffne die Adresse, die Cloudflare für deinen Worker anzeigt. Wähle Benutzernamen und Passwort und gib das Einrichtungspasswort ein. Speichere danach im Kontomenü einen Wiederherstellungscode, denn ein Zurücksetzen per E-Mail gibt es nicht.</p>`],
				["Haushalt einladen", `<p>Klick auf deinen Benutzernamen, wähle <b>Partner einladen</b> und schick jeder Person die Adresse und einen eigenen Code. Sobald alle ein Konto haben, öffnest du ein Projekt, wählst <b>Teilen</b> und gibst ihre Benutzernamen ein.</p>`],
			],
			after: `<p>Scheitert die Anmeldung mit Fehler 1102, hat sie mehr CPU-Zeit gebraucht, als der Gratis-Tarif erlaubt. Im Bezahltarif liegt das Limit höher. {config}Tarife, Limits und eigene Domain (Englisch){/}.</p>`,
		},
		docker: {
			title: "Mit Docker Compose installieren",
			lead: "Lass vorher einen Hostnamen wie tasks.example.org auf deinen Server zeigen.",
			items: [
				["Code holen", `<pre><code>git clone https://github.com/matthacksteiner/pairlist.git
cd pairlist
cp .env.example .env</code></pre><p>Setze <code>DOMAIN</code> in der <code>.env</code> auf deinen Hostnamen, ohne https://.</p>`],
				["Container starten", `<pre><code>docker compose up -d --build
docker compose ps</code></pre><p>Nach etwa einer Minute sind <code>app</code> und <code>backup</code> „healthy“, und <code>proxy</code> läuft.</p>`],
				["Konto anlegen", `<pre><code>docker compose exec -T app node server/index.js invite</code></pre><p>Öffne deine Adresse, wähle <b>Einladung erhalten? Konto erstellen</b> und gib den Code innerhalb von 24 Stunden ein. Speichere danach im Kontomenü einen Wiederherstellungscode.</p>`],
				["Haushalt einladen", `<p>Klick auf deinen Benutzernamen, wähle <b>Partner einladen</b> und schick jeder Person die Adresse und einen eigenen Code. Danach teilst du ein Projekt mit ihren Benutzernamen.</p>`],
			],
			after: `<p>Belegt nginx schon die Ports 80 und 443? {config}So läuft Pairlist dahinter (Englisch){/}. Startet etwas nicht, schau in die {trouble}Fehlerhilfe (Englisch){/}.</p>`,
		},
	},
	copy: { button: "Kopieren", copied: "Kopiert", selected: "Markiert", status: "Befehl kopiert", manual: "Befehl markiert. Kopiere ihn mit Strg+C oder Cmd+C." },
	diagram: { client: "Browser oder Android-App", server: "Dein Server, Docker Compose", parts: [["Caddy", "HTTPS"], ["App", "Node und SQLite"], ["Backup", "täglicher Snapshot"]] },
	sections: [
		{
			id: "backups",
			title: "Backups und Updates",
			html: `<p>Mit Docker schreibt ein eigener Container ohne Netzwerkzugriff alle 24 Stunden einen geprüften Snapshot der Datenbank. Der ist unverschlüsselt und liegt auf demselben Server. Kopiere ihn deshalb zusätzlich an einen anderen Ort.</p>
<pre><code>docker compose exec -T backup node ops/backup.mjs once &&
git pull &&
docker compose up -d --build</code></pre>
<p>Die Befehle erstellen einen Snapshot, holen die neue Version und starten Pairlist neu. Aktualisiere den Server vor der Android-App. Das erste Konto sieht im Browser einen Hinweis, wenn es etwas Neues gibt. Von selbst aktualisiert sich der Server nie. {operations}Backup zurückspielen, Schritt für Schritt (Englisch){/}.</p>`,
		},
		{
			id: "security",
			title: "So ist Pairlist abgesichert",
			html: `<ul><li>Neue Konten brauchen einen Einmalcode. Eine offene Registrierung gibt es nicht.</li><li>Passwörter werden mit scrypt gehasht, Sitzungen und Codes nur als Hash gespeichert.</li><li>Die Container laufen mit schreibgeschütztem Dateisystem und ohne Linux-Capabilities, bis auf die eine, die Caddy für seine Ports braucht.</li><li>Pairlist sendet keine Nutzungsstatistik. Einmal am Tag liest der Server die Versionshinweise auf GitHub, während das erste Konto den Browser nutzt. Das lässt sich abschalten.</li></ul>
<p>Pairlist ist für Menschen gedacht, die einander vertrauen, nicht für Fremde auf einem gemeinsamen Server. Aufgaben sind nicht Ende-zu-Ende-verschlüsselt: Wer den Server betreibt, kann die Datenbank lesen. {security}Das ganze Sicherheitsmodell (Englisch){/}.</p>`,
		},
		{
			id: "limits",
			title: "Was Pairlist nicht kann",
			html: `<ul><li>Boards, Gantt-Diagramme und Zeiterfassung</li><li>CalDAV oder Kalenderabgleich mit anderen Apps</li><li>Eine native iPhone-App (über Safari kannst du Pairlist aber auf den Home-Bildschirm legen)</li><li>Single Sign-on und Passwort-Reset per E-Mail</li><li>Dateien über 5 MiB</li></ul><p>Brauchst du etwas davon, bist du mit einem anderen Programm besser dran.</p>`,
		},
		{
			id: "questions",
			title: "Häufige Fragen",
			html: `<h3>Unterstützt Pairlist CalDAV?</h3><p>Nein. Apps wie Tasks.org oder Thunderbird können sich nicht damit verbinden. Aufgaben mit Datum stehen im Kalender von Pairlist. Wenn du CalDAV brauchst, nimm einen anderen Server.</p>
<h3>Was passiert mit unseren Daten, wenn das Projekt endet?</h3><p>Euer Server läuft weiter, denn er hängt an keinem Server des Projekts. Nur Updates und Sicherheitskorrekturen kämen dann nicht mehr. Der Code steht unter der MIT-Lizenz, jeder darf ihn also weiterführen.</p><p>Mit Docker liegt alles in einer SQLite-Datei, die du kopieren und mit gängigen Programmen öffnen kannst. Bei Cloudflare liegen die Daten in deinem eigenen Konto, einen Export dafür hat Pairlist aber noch nicht.</p>`,
		},
	],
	end: { title: "Erst umsehen, dann installieren.", body: "Die Demo führt den echten Server-Code in deinem Browser aus, mit einem Beispielhaushalt. Du musst nichts installieren und nichts aufräumen." },
};

export default { en, de };
