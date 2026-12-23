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
			lead: "Everything happens in the browser. Pairlist is free, and Cloudflare’s free plan is usually enough for a household.",
			items: [
				["Deploy", `<p>The button copies Pairlist into your GitHub account and deploys it to your Cloudflare account. When it asks for <code>ADMIN_TOKEN</code>, choose a long password and save it in your password manager. This is your setup password.</p><p>{deploy}Deploy to Cloudflare{/}</p>`],
				["Create your account", `<p>Open the address Cloudflare shows for your Worker. Choose a username and a password and enter the setup password. Then save a recovery code from the account menu: there is no password reset by email.</p>`],
				["Invite your household", `<p>Select your username, choose <b>Invite partner</b> and send each person the address and a code of their own. Once they have signed up, open a project, choose <b>Share</b> and enter their usernames.</p>`],
			],
			after: `<p>More on {config}plans, limits and your own domain{/}. If something does not work, see {trouble}Troubleshooting{/}.</p>`,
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
			lead: "Du brauchst dafür nur den Browser. Pairlist ist kostenlos, und für einen Haushalt reicht meist der Gratis-Tarif von Cloudflare.",
			items: [
				["Deployen", `<p>Der Button kopiert Pairlist in dein GitHub-Konto und deployt es in dein Cloudflare-Konto. Fragt Cloudflare nach <code>ADMIN_TOKEN</code>, wähle ein langes Passwort und speichere es im Passwortmanager. Das ist dein Einrichtungspasswort.</p><p>{deploy}Deploy to Cloudflare{/}</p>`],
				["Konto anlegen", `<p>Öffne die Adresse, die Cloudflare für deinen Worker anzeigt. Wähle Benutzernamen und Passwort und gib das Einrichtungspasswort ein. Speichere danach im Kontomenü einen Wiederherstellungscode, denn ein Zurücksetzen per E-Mail gibt es nicht.</p>`],
				["Haushalt einladen", `<p>Klick auf deinen Benutzernamen, wähle <b>Partner einladen</b> und schick jeder Person die Adresse und einen eigenen Code. Sobald alle ein Konto haben, öffnest du ein Projekt, wählst <b>Teilen</b> und gibst ihre Benutzernamen ein.</p>`],
			],
			after: `<p>Mehr zu {config}Tarifen, Limits und eigener Domain{/}. Klappt etwas nicht, schau in die {trouble}Fehlerhilfe{/}.</p>`,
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
			after: `<p>Belegt nginx schon die Ports 80 und 443? {config}So läuft Pairlist dahinter{/}. Startet etwas nicht, schau in die {trouble}Fehlerhilfe{/}.</p>`,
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
<p>Die Befehle erstellen einen Snapshot, holen die neue Version und starten Pairlist neu. Aktualisiere den Server vor der Android-App. Das erste Konto sieht im Browser einen Hinweis, wenn es etwas Neues gibt. Von selbst aktualisiert sich der Server nie. {operations}Backup zurückspielen, Schritt für Schritt{/}.</p>`,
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

const fr: typeof en = {
	title: "To-do list et gestion de tâches auto-hébergées | Pairlist",
	description:
		"Une to-do list partagée sur votre serveur avec Docker, ou sur Cloudflare sans terminal. Licence MIT, un fichier SQLite, appli web et appli Android.",
	h1: "Hébergez votre propre serveur de to-do list",
	lead: "Pairlist est un petit gestionnaire de tâches open source pour un foyer : un processus Node, un fichier SQLite, une application web et une application Android. Hébergez-le avec Docker ou laissez Cloudflare le faire tourner.",
	docker: "Installer avec Docker",
	cloudflare: "Déployer sur Cloudflare",
	choose: {
		title: "Docker ou Cloudflare ?",
		html: `<p>Les deux exécutent le même code avec les mêmes fonctions. Si vous avez déjà un serveur chez vous ou en location, choisissez Docker. Sinon, Cloudflare est le chemin le plus court.</p>`,
		head: ["", "Docker", "Cloudflare Workers"],
		rows: [
			["Il vous faut", "Un serveur Linux avec environ 1 Gio de RAM, Docker, un nom d’hôte, les ports 80 et 443", "Des comptes gratuits chez Cloudflare et GitHub"],
			["Terminal", "Oui", "Non"],
			["Où sont vos données", "Fichier SQLite sur votre serveur", "Durable Object dans votre compte Cloudflare"],
			["HTTPS", "Caddy obtient le certificat", "Inclus"],
			["Sauvegardes", "Instantané quotidien vérifié, les 14 derniers sont conservés", "Restauration à tout instant des 30 derniers jours"],
			["Mises à jour", "<code>git pull</code> puis reconstruction", "Fusionner la nouvelle version dans votre copie sur GitHub"],
			["Coût", "Seulement votre hébergement", "Offre gratuite avec une limite quotidienne de requêtes, ou offre payante"],
			["Service vocal sur votre réseau local", "Possible", "Impossible"],
		],
	},
	steps: {
		cloudflare: {
			title: "L’installer sur Cloudflare",
			lead: "Tout se passe dans le navigateur. Pairlist est gratuit, et l’offre gratuite de Cloudflare suffit en général pour un foyer.",
			items: [
				["Déployer", `<p>Le bouton copie Pairlist dans votre compte GitHub et le déploie dans votre compte Cloudflare. Quand on vous demande <code>ADMIN_TOKEN</code>, choisissez un mot de passe long et enregistrez-le dans votre gestionnaire de mots de passe. C’est votre mot de passe de configuration.</p><p>{deploy}Deploy to Cloudflare{/}</p>`],
				["Créer votre compte", `<p>Ouvrez l’adresse que Cloudflare affiche pour votre Worker. Choisissez un nom d’utilisateur et un mot de passe, puis saisissez le mot de passe de configuration. Enregistrez ensuite un code de récupération depuis le menu du compte : il n’y a pas de réinitialisation du mot de passe par e-mail.</p>`],
				["Inviter votre foyer", `<p>Touchez votre nom d’utilisateur, choisissez <b>Inviter votre partenaire</b> et envoyez à chaque personne l’adresse et son propre code. Une fois les inscriptions faites, ouvrez un projet, choisissez <b>Partager</b> et saisissez leurs noms d’utilisateur.</p>`],
			],
			after: `<p>En savoir plus sur les {config}offres, les limites et votre propre domaine{/}. Si quelque chose ne fonctionne pas, consultez le {trouble}dépannage{/}.</p>`,
		},
		docker: {
			title: "L’installer avec Docker Compose",
			lead: "Faites d’abord pointer un nom d’hôte comme tasks.example.org vers votre serveur.",
			items: [
				["Récupérer le code", `<pre><code>git clone https://github.com/matthacksteiner/pairlist.git
cd pairlist
cp .env.example .env</code></pre><p>Dans <code>.env</code>, réglez <code>DOMAIN</code> sur votre nom d’hôte, sans https://.</p>`],
				["Démarrer les conteneurs", `<pre><code>docker compose up -d --build
docker compose ps</code></pre><p>Au bout d’une minute environ, <code>app</code> et <code>backup</code> sont en bon état (healthy) et <code>proxy</code> tourne.</p>`],
				["Créer votre compte", `<pre><code>docker compose exec -T app node server/index.js invite</code></pre><p>Ouvrez l’adresse de votre serveur dans un navigateur, choisissez <b>Vous avez une invitation ? Créer un compte</b> et saisissez le code dans les 24 heures. Enregistrez ensuite un code de récupération depuis le menu du compte.</p>`],
				["Inviter votre foyer", `<p>Touchez votre nom d’utilisateur, choisissez <b>Inviter votre partenaire</b> et envoyez à chaque personne l’adresse et son propre code. Utilisez ensuite les noms d’utilisateur de ces personnes pour partager un projet avec elles.</p>`],
			],
			after: `<p>nginx occupe déjà les ports 80 et 443 ? {config}Placez Pairlist derrière nginx{/}. Si quelque chose ne démarre pas, consultez le {trouble}dépannage{/}.</p>`,
		},
	},
	copy: { button: "Copier", copied: "Copié", selected: "Sélectionné", status: "Commande copiée dans le presse-papiers", manual: "Commande sélectionnée. Appuyez sur Ctrl+C ou Commande+C pour la copier." },
	diagram: { client: "Navigateur ou appli Android", server: "Votre serveur, Docker Compose", parts: [["Caddy", "HTTPS"], ["Application", "Node et SQLite"], ["Sauvegarde", "instantané quotidien"]] },
	sections: [
		{
			id: "backups",
			title: "Sauvegardes et mises à jour",
			html: `<p>Avec Docker, un conteneur séparé, sans accès au réseau, écrit toutes les 24 heures un instantané vérifié de la base de données. Cet instantané n’est pas chiffré et reste sur le même serveur : copiez-le donc aussi ailleurs.</p>
<pre><code>docker compose exec -T backup node ops/backup.mjs once &&
git pull &&
docker compose up -d --build</code></pre>
<p>Ces commandes prennent un instantané, récupèrent la nouvelle version et redémarrent les conteneurs. Mettez le serveur à jour avant l’application Android. La première personne à avoir créé un compte voit un avis dans le navigateur quand une mise à jour est disponible ; le serveur ne se met jamais à jour tout seul. {operations}Restaurer une sauvegarde, pas à pas{/}.</p>`,
		},
		{
			id: "security",
			title: "Comment il est sécurisé",
			html: `<ul><li>Tout nouveau compte demande un code à usage unique. Il n’y a pas d’inscription libre.</li><li>Les mots de passe sont hachés avec scrypt. Les sessions et les codes sont stockés sous forme d’empreintes.</li><li>Les conteneurs tournent avec un système de fichiers en lecture seule et sans capacités Linux, à part celle dont Caddy a besoin pour ses ports.</li><li>Pairlist n’envoie aucune statistique d’utilisation. Une fois par jour, pendant que la première personne à avoir créé un compte utilise l’application web, le serveur lit les notes de version sur GitHub. Vous pouvez désactiver cette lecture.</li></ul>
<p>Pairlist est destiné à des personnes qui se font confiance, pas à des inconnus sur un même serveur. Les tâches ne sont pas chiffrées de bout en bout : la personne qui gère le serveur peut lire la base de données. {security}Le modèle de sécurité complet (en anglais){/}.</p>`,
		},
		{
			id: "limits",
			title: "Ce que Pairlist ne fait pas",
			html: `<ul><li>Pas de tableaux, pas de diagrammes de Gantt, pas de suivi du temps.</li><li>Pas de CalDAV ni de synchronisation de calendrier avec d’autres applications.</li><li>Pas d’application iPhone native, mais vous pouvez ajouter Pairlist à l’écran d’accueil depuis Safari.</li><li>Pas d’authentification unique (SSO) ni de réinitialisation du mot de passe par e-mail.</li><li>Pas de fichiers de plus de 5 Mio.</li></ul><p>Si vous en avez besoin, un autre outil vous conviendra mieux.</p>`,
		},
		{
			id: "questions",
			title: "Questions fréquentes",
			html: `<h3>Pairlist prend-il en charge CalDAV ?</h3><p>Non. Les applications comme Tasks.org ou Thunderbird ne peuvent pas s’y connecter. Les tâches datées apparaissent dans le calendrier de Pairlist. S’il vous faut CalDAV, choisissez un autre serveur.</p>
<h3>Que deviennent nos données si le projet s’arrête ?</h3><p>Votre serveur continue de fonctionner, car il ne dépend d’aucun serveur du projet. Seuls les correctifs de sécurité et les mises à jour s’arrêteraient. Le code est sous licence MIT : n’importe qui peut le reprendre.</p><p>Avec Docker, tout tient dans un fichier SQLite que vous pouvez copier et ouvrir avec des outils standard. Sur Cloudflare, les données sont dans votre propre compte, mais Pairlist ne propose pas encore de les exporter.</p>`,
		},
	],
	end: { title: "Faites le tour avant d’installer.", body: "La démo exécute le vrai code du serveur dans votre navigateur, avec un foyer fictif. Rien à installer, rien à nettoyer." },
};

const es: typeof en = {
	title: "Lista de tareas autoalojada en tu servidor | Pairlist",
	description:
		"Gestiona tareas compartidas en tu propio servidor con Docker, o en Cloudflare sin terminal. Licencia MIT, un archivo SQLite, app web y app para Android.",
	h1: "Monta tu propio servidor de tareas",
	lead: "Pairlist es un pequeño gestor de tareas open source para casa: un proceso de Node, un archivo SQLite, una app web y una app para Android. Alójalo con Docker o deja que lo ejecute Cloudflare.",
	docker: "Instalar con Docker",
	cloudflare: "Desplegar en Cloudflare",
	choose: {
		title: "¿Docker o Cloudflare?",
		html: `<p>Las dos opciones ejecutan el mismo código y tienen las mismas funciones. Si ya tienes un servidor en casa o alquilas uno, elige Docker. Si no, Cloudflare es el camino más corto.</p>`,
		head: ["", "Docker", "Cloudflare Workers"],
		rows: [
			["Necesitas", "Un servidor Linux con aproximadamente 1 GiB de RAM, Docker, un nombre de host y los puertos 80 y 443", "Cuentas gratuitas de Cloudflare y GitHub"],
			["Terminal", "Sí", "No"],
			["Dónde están tus datos", "En un archivo SQLite de tu servidor", "En un Durable Object de tu cuenta de Cloudflare"],
			["HTTPS", "Caddy obtiene el certificado", "Incluido"],
			["Copias de seguridad", "Una instantánea diaria verificada; se conservan las 14 últimas", "Restauración a cualquier momento de los últimos 30 días"],
			["Actualizaciones", "<code>git pull</code> y volver a crear las imágenes", "Fusionar la versión nueva en tu copia de GitHub"],
			["Coste", "Solo tu alojamiento", "Plan gratuito con un límite diario de peticiones, o el plan de pago"],
			["Servicio de voz en tu red local", "Posible", "No es posible"],
		],
	},
	steps: {
		cloudflare: {
			title: "Instalar en Cloudflare",
			lead: "Todo se hace desde el navegador. Pairlist es gratis, y el plan gratuito de Cloudflare suele bastar para una casa.",
			items: [
				["Despliega", `<p>El botón copia Pairlist en tu cuenta de GitHub y lo despliega en tu cuenta de Cloudflare. Cuando te pida <code>ADMIN_TOKEN</code>, elige una contraseña larga y guárdala en tu gestor de contraseñas. Es tu contraseña de configuración.</p><p>{deploy}Desplegar en Cloudflare{/}</p>`],
				["Crea tu cuenta", `<p>Abre la dirección que Cloudflare muestra para tu Worker. Elige un nombre de usuario y una contraseña e introduce la contraseña de configuración. Después guarda un código de recuperación desde el menú de la cuenta: no hay restablecimiento de contraseña por correo electrónico.</p>`],
				["Invita a los de casa", `<p>Selecciona tu nombre de usuario, elige <b>Invitar a tu pareja</b> y envía a cada persona la dirección y un código propio. Cuando se hayan registrado, abre un proyecto, elige <b>Compartir</b> e introduce sus nombres de usuario.</p>`],
			],
			after: `<p>Más información sobre {config}planes, límites y dominio propio{/}. Si algo no funciona, consulta {trouble}Solución de problemas{/}.</p>`,
		},
		docker: {
			title: "Instalar con Docker Compose",
			lead: "Antes, haz que un nombre de host como tasks.example.org apunte a tu servidor.",
			items: [
				["Descarga el código", `<pre><code>git clone https://github.com/matthacksteiner/pairlist.git
cd pairlist
cp .env.example .env</code></pre><p>En <code>.env</code>, pon tu nombre de host en <code>DOMAIN</code>, sin https://.</p>`],
				["Arranca los contenedores", `<pre><code>docker compose up -d --build
docker compose ps</code></pre><p>Al cabo de un minuto aproximadamente, <code>app</code> y <code>backup</code> aparecen como «healthy» y <code>proxy</code> está en ejecución.</p>`],
				["Crea tu cuenta", `<pre><code>docker compose exec -T app node server/index.js invite</code></pre><p>Abre la dirección de tu servidor en un navegador, selecciona <b>¿Tienes una invitación? Crea tu cuenta</b> e introduce el código en un plazo de 24 horas. Después guarda un código de recuperación desde el menú de la cuenta.</p>`],
				["Invita a los de casa", `<p>Selecciona tu nombre de usuario, elige <b>Invitar a tu pareja</b> y envía a cada persona la dirección y un código propio. Después usa sus nombres de usuario para compartir un proyecto con ellas.</p>`],
			],
			after: `<p>¿nginx ya ocupa los puertos 80 y 443? {config}Pon Pairlist detrás{/}. Si algo no arranca, consulta {trouble}Solución de problemas{/}.</p>`,
		},
	},
	copy: { button: "Copiar", copied: "Copiado", selected: "Seleccionado", status: "Comando copiado al portapapeles", manual: "Comando seleccionado. Pulsa Ctrl+C o Comando+C para copiarlo." },
	diagram: { client: "Navegador o app para Android", server: "Tu servidor, Docker Compose", parts: [["Caddy", "HTTPS"], ["App", "Node y SQLite"], ["Copia", "instantánea diaria"]] },
	sections: [
		{
			id: "backups",
			title: "Copias de seguridad y actualizaciones",
			html: `<p>Con Docker, un contenedor aparte sin acceso a la red guarda cada 24 horas una instantánea verificada de la base de datos. No está cifrada y se queda en el mismo servidor, así que cópiala también en otro sitio.</p>
<pre><code>docker compose exec -T backup node ops/backup.mjs once &&
git pull &&
docker compose up -d --build</code></pre>
<p>Estos comandos crean una instantánea, descargan la versión nueva y reinician el servicio. Actualiza el servidor antes que la app para Android. La primera persona que creó una cuenta ve un aviso en el navegador cuando hay una actualización; el servidor nunca se actualiza solo. {operations}Restaurar una copia de seguridad, paso a paso{/}.</p>`,
		},
		{
			id: "security",
			title: "Cómo está protegido",
			html: `<ul><li>Las cuentas nuevas necesitan un código de un solo uso. No hay registro abierto.</li><li>Las contraseñas se protegen con un hash scrypt. Las sesiones y los códigos se guardan como hashes.</li><li>Los contenedores se ejecutan con un sistema de archivos de solo lectura y sin capacidades de Linux, salvo la que Caddy necesita para sus puertos.</li><li>Pairlist no envía estadísticas de uso. Una vez al día, mientras la primera persona que creó una cuenta usa la app web, el servidor lee las notas de versión en GitHub. Puedes desactivarlo.</li></ul>
<p>Pairlist está pensado para personas que confían entre sí, no para desconocidos en un mismo servidor. Las tareas no están cifradas de extremo a extremo: quien gestiona el servidor puede leer la base de datos. {security}El modelo de seguridad completo (en inglés){/}.</p>`,
		},
		{
			id: "limits",
			title: "Lo que Pairlist no hace",
			html: `<ul><li>No tiene tableros, diagramas de Gantt ni control de tiempo.</li><li>No tiene CalDAV ni sincronización de calendarios con otras apps.</li><li>No hay app nativa para iPhone, pero puedes añadir Pairlist a la pantalla de inicio desde Safari.</li><li>No tiene inicio de sesión único ni restablecimiento de contraseña por correo electrónico.</li><li>No admite archivos de más de 5 MiB.</li></ul><p>Si necesitas algo de esto, te irá mejor con otra herramienta.</p>`,
		},
		{
			id: "questions",
			title: "Preguntas frecuentes",
			html: `<h3>¿Pairlist es compatible con CalDAV?</h3><p>No. Apps como Tasks.org o Thunderbird no pueden conectarse. Las tareas con fecha aparecen en el calendario de Pairlist. Si necesitas CalDAV, elige otro servidor.</p>
<h3>¿Qué pasa con nuestros datos si el proyecto se acaba?</h3><p>Tu servidor sigue funcionando, porque no depende de ningún servidor del proyecto. Solo dejarían de llegar las actualizaciones y las correcciones de seguridad. El código tiene licencia MIT, así que cualquiera puede continuarlo.</p><p>Con Docker, todo está en un archivo SQLite que puedes copiar y abrir con herramientas estándar. En Cloudflare, los datos están en tu propia cuenta, pero Pairlist todavía no permite exportarlos.</p>`,
		},
	],
	end: { title: "Echa un vistazo antes de instalar.", body: "La demo ejecuta el código real del servidor en tu navegador, con una familia de ejemplo. No hay que instalar nada ni limpiar nada después." },
};

const it: typeof en = {
	title: "To-do list self-hosted e gestione attività | Pairlist",
	description:
		"Gestisci una to-do list condivisa sul tuo server con Docker, o su Cloudflare senza terminale. Licenza MIT, un file SQLite, app web e app Android.",
	h1: "La tua to-do list sul tuo server",
	lead: "Pairlist è un piccolo gestore di attività open source per la casa: un processo Node, un file SQLite, un’app web e un’app Android. Installa tutto con Docker oppure lascia che se ne occupi Cloudflare.",
	docker: "Installa con Docker",
	cloudflare: "Deploy su Cloudflare",
	choose: {
		title: "Docker o Cloudflare?",
		html: `<p>Entrambi eseguono lo stesso codice con le stesse funzioni. Se hai già un server a casa o ne noleggi uno, scegli Docker. Altrimenti Cloudflare è la strada più breve.</p>`,
		head: ["", "Docker", "Cloudflare Workers"],
		rows: [
			["Ti serve", "Server Linux con circa 1 GiB di RAM, Docker, un nome host, porte 80 e 443", "Account gratuiti su Cloudflare e GitHub"],
			["Terminale", "Sì", "No"],
			["Dove stanno i dati", "File SQLite sul tuo server", "Durable Object nel tuo account Cloudflare"],
			["HTTPS", "Il certificato lo ottiene Caddy", "Incluso"],
			["Backup", "Snapshot giornaliero verificato, si conservano gli ultimi 14", "Ripristino a qualsiasi momento degli ultimi 30 giorni"],
			["Aggiornamenti", "<code>git pull</code> e nuova build", "Integra la nuova versione nella tua copia su GitHub"],
			["Costo", "Solo il tuo hosting", "Piano gratuito con un limite giornaliero di richieste, o piano a pagamento"],
			["Servizio vocale nella rete locale", "Possibile", "Non possibile"],
		],
	},
	steps: {
		cloudflare: {
			title: "Configurala su Cloudflare",
			lead: "Si fa tutto nel browser. Pairlist è gratuita, e per una famiglia di solito basta il piano gratuito di Cloudflare.",
			items: [
				["Deploy", `<p>Il pulsante copia Pairlist nel tuo account GitHub e la distribuisce nel tuo account Cloudflare. Quando ti chiede <code>ADMIN_TOKEN</code>, scegli una password lunga e salvala nel tuo gestore di password. È la tua password di configurazione.</p><p>{deploy}Deploy su Cloudflare{/}</p>`],
				["Crea il tuo account", `<p>Apri l’indirizzo che Cloudflare mostra per il tuo Worker. Scegli un nome utente e una password e inserisci la password di configurazione. Poi salva un codice di recupero dal menu dell’account: il ripristino della password via e-mail non esiste.</p>`],
				["Invita chi vive con te", `<p>Seleziona il tuo nome utente, scegli <b>Invita il partner</b> e invia a ogni persona l’indirizzo e un codice personale. Quando tutte le persone si sono registrate, apri un progetto, scegli <b>Condividi</b> e inserisci i loro nomi utente.</p>`],
			],
			after: `<p>Altre informazioni su {config}piani, limiti e dominio personalizzato{/}. Se qualcosa non funziona, consulta {trouble}Risoluzione dei problemi{/}.</p>`,
		},
		docker: {
			title: "Installala con Docker Compose",
			lead: "Prima fai puntare al tuo server un nome host come tasks.example.org.",
			items: [
				["Scarica il codice", `<pre><code>git clone https://github.com/matthacksteiner/pairlist.git
cd pairlist
cp .env.example .env</code></pre><p>In <code>.env</code> imposta <code>DOMAIN</code> sul tuo nome host, senza https://.</p>`],
				["Avvia i container", `<pre><code>docker compose up -d --build
docker compose ps</code></pre><p>Dopo circa un minuto, <code>app</code> e <code>backup</code> sono healthy e <code>proxy</code> è in esecuzione.</p>`],
				["Crea il tuo account", `<pre><code>docker compose exec -T app node server/index.js invite</code></pre><p>Apri l’indirizzo del tuo server in un browser, scegli <b>Hai un invito? Crea un account</b> e inserisci il codice entro 24 ore. Poi salva un codice di recupero dal menu dell’account.</p>`],
				["Invita chi vive con te", `<p>Seleziona il tuo nome utente, scegli <b>Invita il partner</b> e invia a ogni persona l’indirizzo e un codice personale. Poi usa i loro nomi utente per condividere un progetto.</p>`],
			],
			after: `<p>Nginx usa già le porte 80 e 443? {config}Metti Pairlist dietro nginx{/}. Se qualcosa non parte, consulta {trouble}Risoluzione dei problemi{/}.</p>`,
		},
	},
	copy: { button: "Copia", copied: "Copiato", selected: "Selezionato", status: "Comando copiato negli appunti", manual: "Comando selezionato. Premi Ctrl+C o Command+C per copiarlo." },
	diagram: { client: "Browser o app Android", server: "Il tuo server, Docker Compose", parts: [["Caddy", "HTTPS"], ["App", "Node e SQLite"], ["Backup", "snapshot giornaliero"]] },
	sections: [
		{
			id: "backups",
			title: "Backup e aggiornamenti",
			html: `<p>Con Docker, un container separato senza accesso alla rete scrive ogni 24 ore uno snapshot verificato del database. Lo snapshot non è cifrato e resta sullo stesso server: copialo anche altrove.</p>
<pre><code>docker compose exec -T backup node ops/backup.mjs once &&
git pull &&
docker compose up -d --build</code></pre>
<p>Questi comandi creano uno snapshot, scaricano la nuova versione e riavviano il server. Aggiorna il server prima dell’app Android. La prima persona che ha creato un account vede un avviso nel browser quando è disponibile un aggiornamento; il server non si aggiorna mai da solo. {operations}Ripristinare un backup, passo per passo{/}.</p>`,
		},
		{
			id: "security",
			title: "Com’è protetta Pairlist",
			html: `<ul><li>Per i nuovi account serve un codice monouso. Non c’è registrazione libera.</li><li>Le password sono sottoposte a hashing con scrypt. Sessioni e codici sono salvati come hash.</li><li>I container girano con il file system in sola lettura e senza capability di Linux, tranne quella che serve a Caddy per le sue porte.</li><li>Pairlist non invia statistiche di utilizzo. Una volta al giorno, mentre la prima persona che ha creato un account usa l’app web, il server legge le note di versione su GitHub. Puoi disattivare il controllo degli aggiornamenti.</li></ul>
<p>Pairlist è pensata per persone che si fidano l’una dell’altra, non per sconosciuti sullo stesso server. Le attività non sono cifrate end-to-end: chi gestisce il server può leggere il database. {security}Il modello di sicurezza completo (in inglese){/}.</p>`,
		},
		{
			id: "limits",
			title: "Che cosa Pairlist non fa",
			html: `<ul><li>Niente bacheche, niente diagrammi di Gantt, niente monitoraggio del tempo dedicato alle attività.</li><li>Niente CalDAV e nessuna sincronizzazione del calendario con altre app.</li><li>Nessuna app nativa per iPhone, ma puoi aggiungere Pairlist alla schermata Home da Safari.</li><li>Niente single sign-on e nessun ripristino della password via e-mail.</li><li>Nessun file più grande di 5 MiB.</li></ul><p>Se ti servono queste funzioni, è meglio un altro strumento.</p>`,
		},
		{
			id: "questions",
			title: "Domande frequenti",
			html: `<h3>Pairlist supporta CalDAV?</h3><p>No. App come Tasks.org o Thunderbird non possono collegarsi. Le attività con una data compaiono nel calendario di Pairlist. Se ti serve CalDAV, scegli un altro server.</p>
<h3>Che fine fanno i nostri dati se il progetto si ferma?</h3><p>Il tuo server continua a funzionare, perché non dipende da nessun server del progetto. Mancherebbero solo gli aggiornamenti e le correzioni di sicurezza. Il codice è distribuito con licenza MIT, quindi chiunque può portarlo avanti.</p><p>Con Docker, tutto si trova in un unico file SQLite che puoi copiare e aprire con strumenti standard. Su Cloudflare, i dati sono nel tuo account, ma Pairlist non ha ancora un modo per esportarli.</p>`,
		},
	],
	end: { title: "Guardati intorno prima di installare.", body: "La demo esegue nel tuo browser il vero codice del server, con una famiglia di esempio. Niente da installare, niente da ripulire." },
};

const nl: typeof en = {
	title: "To-do-lijst en takenbeheer zelf hosten | Pairlist",
	description:
		"Draai een gedeelde to-do-lijst op je eigen server met Docker, of bij Cloudflare zonder terminal. MIT-licentie, één SQLite-bestand, web- en Android-app.",
	h1: "Host je eigen to-do-lijst",
	lead: "Pairlist is een kleine opensource-takenbeheerder voor een huishouden: één Node-proces, één SQLite-bestand, een webapp en een Android-app. Host hem met Docker of laat Cloudflare hem draaien.",
	docker: "Installeren met Docker",
	cloudflare: "Deployen naar Cloudflare",
	choose: {
		title: "Docker of Cloudflare?",
		html: `<p>Beide draaien dezelfde code met dezelfde functies. Heb je al een server thuis of huur je er een, kies dan Docker. Zo niet, dan is Cloudflare de kortste weg.</p>`,
		head: ["", "Docker", "Cloudflare Workers"],
		rows: [
			["Je hebt nodig", "Linux-server met ongeveer 1 GiB RAM, Docker, een hostnaam, poorten 80 en 443", "Gratis accounts bij Cloudflare en GitHub"],
			["Terminal", "Ja", "Nee"],
			["Waar je gegevens staan", "SQLite-bestand op je server", "Durable Object in je Cloudflare-account"],
			["HTTPS", "Caddy haalt het certificaat op", "Inbegrepen"],
			["Back-ups", "Dagelijks een gecontroleerde snapshot, de laatste 14 blijven bewaard", "Herstellen naar elk moment in de afgelopen 30 dagen"],
			["Updates", "<code>git pull</code> en opnieuw bouwen", "De nieuwe versie mergen in je kopie op GitHub"],
			["Kosten", "Alleen je hosting", "Gratis abonnement met een daglimiet voor requests, of het betaalde abonnement"],
			["Spraakdienst in je lokale netwerk", "Mogelijk", "Niet mogelijk"],
		],
	},
	steps: {
		cloudflare: {
			title: "Instellen bij Cloudflare",
			lead: "Alles gebeurt in de browser. Pairlist is gratis en het gratis abonnement van Cloudflare is meestal genoeg voor een huishouden.",
			items: [
				["Deployen", `<p>De knop kopieert Pairlist naar je GitHub-account en deployt het naar je Cloudflare-account. Wordt er om <code>ADMIN_TOKEN</code> gevraagd, kies dan een lang wachtwoord en bewaar het in je wachtwoordmanager. Dit is je installatiewachtwoord.</p><p>{deploy}Deploy to Cloudflare{/}</p>`],
				["Maak je account aan", `<p>Open het adres dat Cloudflare voor je Worker toont. Kies een gebruikersnaam en een wachtwoord en voer het installatiewachtwoord in. Bewaar daarna een herstelcode uit het accountmenu: je kunt je wachtwoord niet per e-mail opnieuw instellen.</p>`],
				["Nodig je huisgenoten uit", `<p>Klik op je gebruikersnaam, kies <b>Partner uitnodigen</b> en stuur iedereen het adres en een eigen code. Zodra ze zich hebben geregistreerd, open je een project, kies je <b>Delen</b> en vul je hun gebruikersnamen in.</p>`],
			],
			after: `<p>Meer over {config}abonnementen, limieten en je eigen domein{/}. Werkt iets niet, kijk dan bij {trouble}Problemen oplossen{/}.</p>`,
		},
		docker: {
			title: "Installeren met Docker Compose",
			lead: "Laat eerst een hostnaam zoals tasks.example.org naar je server verwijzen.",
			items: [
				["Haal de code op", `<pre><code>git clone https://github.com/matthacksteiner/pairlist.git
cd pairlist
cp .env.example .env</code></pre><p>Zet <code>DOMAIN</code> in <code>.env</code> op je hostnaam, zonder https://.</p>`],
				["Start de containers", `<pre><code>docker compose up -d --build
docker compose ps</code></pre><p>Na ongeveer een minuut hebben <code>app</code> en <code>backup</code> de status ‘healthy’ en draait <code>proxy</code>.</p>`],
				["Maak je account aan", `<pre><code>docker compose exec -T app node server/index.js invite</code></pre><p>Open het adres van je server in een browser, kies <b>Heb je een uitnodiging? Maak een account aan</b> en voer de code binnen 24 uur in. Bewaar daarna een herstelcode uit het accountmenu.</p>`],
				["Nodig je huisgenoten uit", `<p>Klik op je gebruikersnaam, kies <b>Partner uitnodigen</b> en stuur iedereen het adres en een eigen code. Gebruik daarna hun gebruikersnamen om een project met hen te delen.</p>`],
			],
			after: `<p>Gebruikt nginx de poorten 80 en 443 al? {config}Zet Pairlist erachter{/}. Start iets niet, kijk dan bij {trouble}Problemen oplossen{/}.</p>`,
		},
	},
	copy: { button: "Kopiëren", copied: "Gekopieerd", selected: "Geselecteerd", status: "Commando gekopieerd naar het klembord", manual: "Commando geselecteerd. Druk op Ctrl+C of Command+C om het te kopiëren." },
	diagram: { client: "Browser of Android-app", server: "Je server, Docker Compose", parts: [["Caddy", "HTTPS"], ["App", "Node en SQLite"], ["Back-up", "dagelijkse snapshot"]] },
	sections: [
		{
			id: "backups",
			title: "Back-ups en updates",
			html: `<p>Met Docker schrijft een aparte container zonder netwerktoegang elke 24 uur een gecontroleerde snapshot van de database. Die is niet versleuteld en blijft op dezelfde server staan. Kopieer hem dus ook naar een andere plek.</p>
<pre><code>docker compose exec -T backup node ops/backup.mjs once &&
git pull &&
docker compose up -d --build</code></pre>
<p>Dit maakt een snapshot, haalt de nieuwe versie op en start opnieuw. Werk de server bij vóór de Android-app. De eerste persoon die een account heeft aangemaakt, ziet in de browser een melding als er een update is; de server werkt zichzelf nooit bij. {operations}Een back-up terugzetten, stap voor stap{/}.</p>`,
		},
		{
			id: "security",
			title: "Zo is het beveiligd",
			html: `<ul><li>Voor een nieuw account is een eenmalige code nodig. Er is geen open registratie.</li><li>Wachtwoorden worden gehasht met scrypt. Sessies en codes worden als hash opgeslagen.</li><li>De containers draaien met een bestandssysteem dat alleen kan worden gelezen en zonder Linux-capabilities, behalve de ene die Caddy voor zijn poorten nodig heeft.</li><li>Pairlist stuurt geen gebruiksstatistieken. Eén keer per dag leest de server de release notes op GitHub, zolang de eerste persoon die een account heeft aangemaakt de webapp gebruikt. Dat kun je uitschakelen.</li></ul>
<p>Pairlist is bedoeld voor mensen die elkaar vertrouwen, niet voor onbekenden op één server. Taken zijn niet end-to-end versleuteld: wie de server beheert, kan de database lezen. {security}Het volledige beveiligingsmodel (in het Engels){/}.</p>`,
		},
		{
			id: "limits",
			title: "Wat Pairlist niet doet",
			html: `<ul><li>Geen borden, geen Gantt-diagrammen, geen urenregistratie.</li><li>Geen CalDAV en geen agendasynchronisatie met andere apps.</li><li>Geen native iPhone-app, maar je kunt Pairlist in Safari op je beginscherm zetten.</li><li>Geen single sign-on en geen wachtwoordherstel per e-mail.</li><li>Geen bestanden groter dan 5 MiB.</li></ul><p>Heb je dit wel nodig, dan past een andere tool beter bij je.</p>`,
		},
		{
			id: "questions",
			title: "Veelgestelde vragen",
			html: `<h3>Ondersteunt Pairlist CalDAV?</h3><p>Nee. Apps zoals Tasks.org of Thunderbird kunnen er geen verbinding mee maken. Taken met een datum staan in de agenda binnen Pairlist. Heb je CalDAV nodig, kies dan een andere server.</p>
<h3>Wat gebeurt er met onze gegevens als het project stopt?</h3><p>Je server blijft draaien, want die hangt niet af van een server van het project. Alleen updates en beveiligingsfixes zouden stoppen. De code valt onder de MIT-licentie, dus iedereen mag ermee verdergaan.</p><p>Met Docker staat alles in één SQLite-bestand dat je kunt kopiëren en met standaardtools kunt openen. Bij Cloudflare staan de gegevens in je eigen account, maar Pairlist heeft daar nog geen export voor.</p>`,
		},
	],
	end: { title: "Kijk eerst rond, installeer daarna.", body: "De demo draait de echte servercode in je browser, met een voorbeeldhuishouden. Je hoeft niets te installeren en niets op te ruimen." },
};

export default { en, de, fr, es, it, nl };
