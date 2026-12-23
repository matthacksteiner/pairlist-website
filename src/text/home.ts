const en = {
	title: "Pairlist: free, open-source to-do list app for web & Android",
	description:
		"Plan your day alone or share lists with your household. Free and open source, with reminders and voice input. Runs on your phone or your own server.",
	hero: {
		tagline: ["Your to-do list,", "solo or shared."],
		lead: "Keep your own list private and share groceries, chores and plans with your partner, family or flatmates. <mark>Free and open source</mark>, on your phone or your own server.",
		note: "One person sets it up. Everyone else just signs in.",
		scroll: "Scroll to explore",
		desktop: "Pairlist in a desktop browser with Alex and Sam’s tasks for today",
		phone: "Shared grocery list in Pairlist on a phone",
	},
	features: [
		{
			topic: "Type dates, projects and priorities",
			title: "One line does it.",
			body: [
				"Type “Buy milk tomorrow 8am p1 #Groceries” and Pairlist sets the date, reminder, priority and project. Add labels and sections with @ and /.",
			],
		},
		{
			topic: "Add to-dos by voice",
			title: "Just say it.",
			body: [
				"Hold the plus button and say “Buy milk, pick up the dry cleaning and call Mum tomorrow.” Pairlist turns one recording into three tasks. Review each line, then add them all at once.",
				"Voice input uses your own API key for {voice}a speech service you choose{/}, such as OpenRouter or OpenAI. Pairlist takes no cut.",
			],
		},
		{
			topic: "Shared to-do lists",
			title: "Who’s booking the train?",
			body: [
				"Share a to-do list with your partner, family or flatmates and keep your own inbox private. Assign a task to one person or leave it open to everyone.",
				"Everyone can edit, move and finish tasks. Add a comment, paste a screenshot or attach the tickets.",
			],
			link: "How shared to-do lists work",
		},
		{
			topic: "Reminders by time and place",
			title: "Remind me at the shop.",
			body: [
				"Get a reminder when you arrive somewhere or leave. Complete, reschedule or snooze it right from the notification. Location reminders need the Android app and Google Play services.",
				"The browser sends notifications at the time you set. Chores can repeat, even on the last Friday of each month.",
			],
		},
		{
			topic: "Works offline",
			title: "Even in aisle five.",
			body: [
				"Tick things off without a signal. The browser and the Android app sync when you reconnect and flag conflicting edits.",
				"Two widgets put your list and a quick-add button on your Android home screen.",
			],
			link: "What the Android app can do",
		},
	],
	demo: {
		entry: { words: ["Buy milk", "tomorrow", "8am", "p1", "#Groceries"], date: "Tomorrow", project: "Groceries" },
		voice: {
			lines: ["“Buy milk,", "pick up the dry cleaning", "and call Mum tomorrow.”"],
			tasks: ["Buy milk", "Pick up the dry cleaning", "Call Mum"],
			date: "Tomorrow",
			add: "Add 3 tasks",
			added: "3 tasks added",
		},
		share: { project: "Summer trip", task: "Book the train tickets", assign: "Assign to" },
		remind: {
			now: "now",
			task: "Buy milk",
			place: "Arriving: Supermarket",
			actions: ["Complete", "Schedule", "Snooze"],
			done: "Completed",
		},
		sync: { project: "Groceries", offline: "Offline", online: "Back online", devices: ["Phone", "Browser"], task: "Oat milk" },
		replay: "Replay the animation",
	},
	themes: {
		topic: "Appearance",
		title: ["Seven themes.", "Light or dark."],
		body: "Each theme pairs a colour palette with its own typeface. Pick one in your account menu. Your theme follows you across devices, right down to the Android icon. Set light or dark mode on each device.",
		pick: "Preview a theme",
		mode: "Preview mode",
		light: "Light",
		dark: "Dark",
		alt: "Pairlist in the {theme} theme",
	},
	more: {
		topic: "Projects, subtasks and filters",
		title: "Make it yours.",
		items: [
			[
				"Projects, subtasks and filters",
				"Star favourites, search and drag projects into place. Nest projects four levels deep and subtasks as deep as you like. Organise tasks by section, priority or label and use filters to narrow the list.",
			],
			[
				"Shortcuts, bulk edits and activity",
				"Right-click or press the full stop key for task actions. Move, duplicate, copy, delete or change several tasks together. Press ? for shortcuts or Z to undo. The activity report shows who did what and when.",
			],
			[
				"Six languages",
				"Use English, German, French, Spanish, Italian or Dutch. Quick input understands English as well as your selected language.",
			],
			[
				"Import from Todoist",
				"Import your projects from a backup ZIP or CSV files. You check the dates first and can undo the import for 15 minutes.",
			],
		],
		importLink: "How the import works",
		guide: "Read the user guide",
	},
	setup: {
		topic: "Three ways to run it",
		title: "Your phone, Cloudflare or your own server.",
		lead: "On your own? The Android app needs no server and no account. To share lists, one person sets up a server. Everyone else just signs in.",
		labels: { share: "Sharing", need: "You need", cost: "Cost", data: "Your data" },
		ways: [
			{
				name: "Just your phone",
				share: "Not without a server",
				need: "Android 8 or later",
				cost: "Free",
				data: "On your phone",
				link: "Set up the Android app",
			},
			{
				name: "Cloudflare",
				share: "With everyone you invite",
				need: "Free Cloudflare and GitHub accounts, no terminal",
				cost: "Free plan, with daily limits",
				data: "In your Cloudflare account",
				link: "Set up Cloudflare",
			},
			{
				name: "Your own server",
				share: "With everyone you invite",
				need: "Linux, Docker and a domain name",
				cost: "Only your hosting",
				data: "On your server",
				link: "Set up with Docker",
			},
		],
	},
	android: {
		topic: "Android 8 and up · iPhone",
		title: "Take your list with you.",
		body: "Download the app, open it and choose <b>Only on this phone</b> or <b>With my server</b>. It tells you about new versions and installs them when you ask.",
		more: "Everything about the Android app",
		ios: "<b>On iPhone?</b> Open your server’s address in Safari, tap Share and choose Add to Home Screen. Pairlist then opens like an app. Location reminders work only on Android.",
		alt: "Today in the Pairlist Android app in dark mode",
	},
	end: {
		title: "Free. Without limits.",
		body: "Unlimited people, projects and tasks, with every feature included. There is no paid plan. You pay only for your own hosting and, if you want voice input, for the speech service you choose.",
	},
};

const de: typeof en = {
	title: "Pairlist: kostenlose To-do-App, Open Source, Web & Android",
	description:
		"Plane deinen Tag allein oder teile Listen mit deinem Haushalt. Kostenlos und Open Source, mit Erinnerungen. Läuft auf dem Handy oder deinem Server.",
	hero: {
		tagline: ["Deine To-do-Liste,", "allein oder gemeinsam."],
		lead: "Behalte deine eigene Liste für dich und teile Einkauf, Haushalt und Pläne mit Partner, Familie oder WG. <mark>Kostenlos und Open Source</mark>, auf deinem Handy oder deinem eigenen Server.",
		note: "Eine Person richtet es ein. Alle anderen melden sich einfach an.",
		scroll: "Weiter nach unten",
		desktop: "Pairlist im Browser mit den heutigen Aufgaben von Alex und Sam",
		phone: "Gemeinsame Einkaufsliste in Pairlist auf dem Handy",
	},
	features: [
		{
			topic: "Datum, Projekt und Priorität eintippen",
			title: "Eine Zeile reicht.",
			body: [
				"Tipp „Milch kaufen morgen 8 Uhr p1 #Einkauf“ ein, und Pairlist setzt Datum, Erinnerung, Priorität und Projekt. Etiketten und Abschnitte ergänzt du mit @ und /.",
			],
		},
		{
			topic: "To-dos per Sprache",
			title: "Sag es einfach.",
			body: [
				"Halte den Plus-Button gedrückt und sag: „Milch kaufen, Hemden abholen und morgen Mama anrufen.“ Pairlist macht aus einer Aufnahme drei Aufgaben. Du prüfst jede Zeile und fügst alle auf einmal hinzu.",
				"Die Spracheingabe nutzt deinen eigenen API-Key bei {voice}einem Sprachdienst deiner Wahl{/}, etwa OpenRouter oder OpenAI. Pairlist verdient daran nichts.",
			],
		},
		{
			topic: "Gemeinsame To-do-Listen",
			title: "Wer bucht den Zug?",
			body: [
				"Teile eine To-do-Liste mit Partner, Familie oder WG. Dein eigener Eingang bleibt privat. Eine Aufgabe gehört einer Person oder bleibt für alle offen.",
				"Alle können Aufgaben bearbeiten, verschieben und abhaken. Schreib einen Kommentar dazu, füg einen Screenshot ein oder häng die Tickets an.",
			],
			link: "So funktionieren gemeinsame Listen",
		},
		{
			topic: "Erinnerungen nach Zeit und Ort",
			title: "Erinner mich im Laden.",
			body: [
				"Pairlist erinnert dich, wenn du an einem Ort ankommst oder ihn verlässt. In der Benachrichtigung kannst du die Aufgabe gleich erledigen, verschieben oder schlummern lassen. Für Erinnerungen an Orten brauchst du die Android-App und Google-Play-Dienste.",
				"Der Browser meldet sich zur eingestellten Zeit. Aufgaben im Haushalt können sich wiederholen, auch am letzten Freitag im Monat.",
			],
		},
		{
			topic: "Funktioniert offline",
			title: "Auch ohne Empfang im Supermarkt.",
			body: [
				"Hak Dinge ohne Netz ab. Browser und Android-App gleichen sich ab, sobald du wieder online bist, und zeigen dir widersprüchliche Änderungen.",
				"Zwei Widgets bringen deine Liste und einen Button für neue Aufgaben auf den Android-Startbildschirm.",
			],
			link: "Was die Android-App kann",
		},
	],
	demo: {
		entry: { words: ["Milch kaufen", "morgen", "8 Uhr", "p1", "#Einkauf"], date: "Morgen", project: "Einkauf" },
		voice: {
			lines: ["„Milch kaufen,", "Hemden abholen", "und morgen Mama anrufen.“"],
			tasks: ["Milch kaufen", "Hemden abholen", "Mama anrufen"],
			date: "Morgen",
			add: "3 Aufgaben hinzufügen",
			added: "3 Aufgaben hinzugefügt",
		},
		share: { project: "Sommerurlaub", task: "Zugtickets buchen", assign: "Zuweisen an" },
		remind: {
			now: "jetzt",
			task: "Milch kaufen",
			place: "Bei Ankunft: Supermarkt",
			actions: ["Erledigen", "Planen", "Schlummern"],
			done: "Erledigt",
		},
		sync: { project: "Einkauf", offline: "Offline", online: "Wieder online", devices: ["Handy", "Browser"], task: "Hafermilch" },
		replay: "Animation wiederholen",
	},
	themes: {
		topic: "Darstellung",
		title: ["Sieben Designs.", "Hell oder dunkel."],
		body: "Jedes Design hat eigene Farben und eine eigene Schrift. Du wählst es im Kontomenü, und es gilt auf all deinen Geräten, bis hin zum Android-Icon. Hell oder dunkel stellst du pro Gerät ein.",
		pick: "Design ansehen",
		mode: "Modus ansehen",
		light: "Hell",
		dark: "Dunkel",
		alt: "Pairlist im Design {theme}",
	},
	more: {
		topic: "Projekte, Unteraufgaben und Filter",
		title: "So, wie du es brauchst.",
		items: [
			[
				"Projekte, Unteraufgaben und Filter",
				"Markiere Favoriten, such Projekte und zieh sie an ihren Platz. Projekte lassen sich über vier Ebenen verschachteln, Unteraufgaben beliebig tief. Ordne nach Abschnitt, Priorität oder Etikett und grenz die Liste mit Filtern ein.",
			],
			[
				"Kurzbefehle, Mehrfachauswahl und Verlauf",
				"Ein Rechtsklick oder die Punkt-Taste öffnet das Menü einer Aufgabe. Du kannst mehrere Aufgaben zusammen verschieben, duplizieren, löschen oder ändern. Mit ? siehst du alle Kurzbefehle, mit Z machst du den letzten Schritt rückgängig. Im Verlauf steht, wer wann was erledigt hat.",
			],
			[
				"Sechs Sprachen",
				"Pairlist gibt es auf Deutsch, Englisch, Französisch, Spanisch, Italienisch und Niederländisch. Die Eingabe versteht neben deiner Sprache immer auch Englisch.",
			],
			[
				"Aus Todoist importieren",
				"Nimm deine Projekte als Backup-ZIP oder CSV mit. Du prüfst vorher die Termine und kannst den Import 15 Minuten lang rückgängig machen.",
			],
		],
		importLink: "So läuft der Import",
		guide: "Zur Anleitung (Englisch)",
	},
	setup: {
		topic: "Drei Wege, Pairlist zu nutzen",
		title: "Dein Handy, Cloudflare oder dein eigener Server.",
		lead: "Nur für dich? Dann braucht die Android-App weder Server noch Konto. Zum Teilen richtet eine Person einen Server ein. Alle anderen melden sich einfach an.",
		labels: { share: "Teilen", need: "Du brauchst", cost: "Kosten", data: "Deine Daten" },
		ways: [
			{
				name: "Nur dein Handy",
				share: "Nicht ohne Server",
				need: "Android 8 oder neuer",
				cost: "Kostenlos",
				data: "Auf deinem Handy",
				link: "Android-App einrichten",
			},
			{
				name: "Cloudflare",
				share: "Mit allen, die du einlädst",
				need: "Kostenlose Konten bei Cloudflare und GitHub, kein Terminal",
				cost: "Gratis-Tarif mit Tageslimits",
				data: "In deinem Cloudflare-Konto",
				link: "Cloudflare einrichten",
			},
			{
				name: "Dein eigener Server",
				share: "Mit allen, die du einlädst",
				need: "Linux, Docker und eine Domain",
				cost: "Dein Hosting",
				data: "Auf deinem Server",
				link: "Mit Docker einrichten",
			},
		],
	},
	android: {
		topic: "Ab Android 8 · iPhone",
		title: "Deine Liste, immer dabei.",
		body: "Lade die App herunter, öffne sie und wähle <b>Nur auf diesem Handy</b> oder <b>Mit meinem Server</b>. Neue Versionen meldet sie selbst und installiert sie, wenn du zustimmst.",
		more: "Alles zur Android-App",
		ios: "<b>Du hast ein iPhone?</b> Öffne deinen Server in Safari, tipp auf Teilen und wähle „Zum Home-Bildschirm“. Pairlist startet dann wie eine App. Erinnerungen an Orten gibt es nur auf Android.",
		alt: "Die heutigen Aufgaben in der Android-App von Pairlist im dunklen Modus",
	},
	end: {
		title: "Kostenlos. Ohne Limits.",
		body: "Beliebig viele Personen, Projekte und Aufgaben, alle Funktionen inklusive. Einen Bezahltarif gibt es nicht. Du zahlst nur dein eigenes Hosting und, falls du die Spracheingabe nutzt, den Sprachdienst deiner Wahl.",
	},
};

const fr: typeof en = {
	title: "Pairlist : application to-do list gratuite et open source",
	description:
		"Organisez vos journées ou partagez vos listes à la maison. Gratuit et open source, avec rappels et saisie vocale. Sur votre téléphone ou votre serveur.",
	hero: {
		tagline: ["Votre to-do list,", "en solo ou à plusieurs."],
		lead: "Gardez votre liste personnelle pour vous et partagez courses, ménage et projets en couple, en famille ou en coloc. <mark>Gratuit et open source</mark>, sur votre téléphone ou votre propre serveur.",
		note: "Une personne l’installe. Les autres n’ont qu’à se connecter.",
		scroll: "Faites défiler",
		desktop: "Pairlist dans un navigateur avec les tâches du jour d’Alex et de Sam",
		phone: "Liste de courses partagée dans Pairlist sur un téléphone",
	},
	features: [
		{
			topic: "Date, projet et priorité au clavier",
			title: "Une ligne suffit.",
			body: [
				"Tapez « Acheter du lait demain 8h p1 #Courses » : Pairlist règle la date, le rappel, la priorité et le projet. Ajoutez des étiquettes et des sections avec @ et /.",
			],
		},
		{
			topic: "Dicter ses tâches",
			title: "Dites-le, tout simplement.",
			body: [
				"Maintenez le bouton plus enfoncé et dites « Acheter du lait, passer au pressing et appeler maman demain ». Pairlist transforme un seul enregistrement en trois tâches. Relisez chaque ligne, puis ajoutez le tout.",
				"La saisie vocale utilise votre propre clé API pour {voice}le service vocal de votre choix{/}, par exemple OpenRouter ou OpenAI. Pairlist ne prend aucune commission.",
			],
		},
		{
			topic: "To-do lists partagées",
			title: "Qui réserve le train ?",
			body: [
				"Partagez une to-do list en couple, en famille ou en coloc et gardez votre boîte de réception privée. Assignez une tâche à une personne ou laissez-la non assignée.",
				"Chacun peut modifier, déplacer et terminer les tâches. Ajoutez un commentaire, collez une capture d’écran ou joignez les billets.",
			],
			link: "Comment fonctionne une liste partagée",
		},
		{
			topic: "Rappels selon l’heure et le lieu",
			title: "Un rappel devant le magasin.",
			body: [
				"Recevez un rappel quand vous arrivez quelque part ou quand vous en partez. Terminez ou replanifiez la tâche, ou reportez le rappel depuis la notification. Les rappels selon le lieu demandent l’application Android et les services Google Play.",
				"Le navigateur vous prévient à l’heure choisie. Les tâches ménagères peuvent se répéter, même le dernier vendredi du mois.",
			],
		},
		{
			topic: "Fonctionne hors ligne",
			title: "Même sans réseau au supermarché.",
			body: [
				"Cochez vos tâches sans connexion. Le navigateur et l’application Android se synchronisent dès que vous êtes de nouveau en ligne et signalent les modifications contradictoires.",
				"Deux widgets placent votre liste et un bouton d’ajout rapide sur l’écran d’accueil Android.",
			],
			link: "Tout ce que fait l’application Android",
		},
	],
	demo: {
		entry: { words: ["Acheter du lait", "demain", "8h", "p1", "#Courses"], date: "Demain", project: "Courses" },
		voice: {
			lines: ["« Acheter du lait,", "passer au pressing", "et appeler maman demain. »"],
			tasks: ["Acheter du lait", "Passer au pressing", "Appeler maman"],
			date: "Demain",
			add: "Ajouter 3 tâches",
			added: "3 tâches ajoutées",
		},
		share: { project: "Vacances d’été", task: "Réserver les billets", assign: "Assigner à" },
		remind: {
			now: "maintenant",
			task: "Acheter du lait",
			place: "À l’arrivée : supermarché",
			actions: ["Terminer", "Planifier", "Reporter"],
			done: "Terminée",
		},
		sync: { project: "Courses", offline: "Hors ligne", online: "De nouveau en ligne", devices: ["Téléphone", "Navigateur"], task: "Lait d’avoine" },
		replay: "Rejouer l’animation",
	},
	themes: {
		topic: "Apparence",
		title: ["Sept thèmes.", "Clair ou sombre."],
		body: "Chaque thème a ses couleurs et sa police. Choisissez-le dans le menu de votre compte : il vous suit sur tous vos appareils, jusqu’à l’icône Android. Le mode clair ou sombre se règle sur chaque appareil.",
		pick: "Aperçu d’un thème",
		mode: "Aperçu du mode",
		light: "Clair",
		dark: "Sombre",
		alt: "Pairlist avec le thème {theme}",
	},
	more: {
		topic: "Projets, sous-tâches et filtres",
		title: "À votre façon.",
		items: [
			[
				"Projets, sous-tâches et filtres",
				"Marquez vos favoris, cherchez un projet, glissez-le à sa place. Les projets s’imbriquent sur quatre niveaux, les sous-tâches sans limite. Classez par section, priorité ou étiquette et affinez la liste avec les filtres.",
			],
			[
				"Raccourcis, modification groupée et activité",
				"Un clic droit ou la touche point ouvre le menu d’une tâche. Déplacez, dupliquez, copiez, supprimez ou modifiez plusieurs tâches à la fois. Appuyez sur « ? » pour afficher les raccourcis ou sur Z pour annuler. L’activité montre qui a fait quoi et quand.",
			],
			[
				"Six langues",
				"Pairlist existe en français, anglais, allemand, espagnol, italien et néerlandais. La saisie rapide comprend toujours l’anglais en plus de votre langue.",
			],
			[
				"Importer depuis Todoist",
				"Récupérez vos projets avec une sauvegarde ZIP ou des fichiers CSV. Vérifiez les dates avant l’import. Vous pouvez ensuite l’annuler pendant 15 minutes.",
			],
		],
		importLink: "Comment fonctionne l’import (en anglais)",
		guide: "Lire le guide d’utilisation (en anglais)",
	},
	setup: {
		topic: "Trois façons de l’utiliser",
		title: "Votre téléphone, Cloudflare ou votre propre serveur.",
		lead: "Pour vous seul ? L’application Android fonctionne sans serveur et sans compte. Pour partager des listes, une personne installe un serveur. Les autres n’ont qu’à se connecter.",
		labels: { share: "Partage", need: "Il vous faut", cost: "Coût", data: "Vos données" },
		ways: [
			{
				name: "Le téléphone seul",
				share: "Pas sans serveur",
				need: "Android 8 ou plus récent",
				cost: "Gratuit",
				data: "Sur votre téléphone",
				link: "Installer l’application Android",
			},
			{
				name: "Cloudflare",
				share: "Avec toutes les personnes invitées",
				need: "Des comptes Cloudflare et GitHub gratuits, sans terminal",
				cost: "Offre gratuite, avec des limites par jour",
				data: "Dans votre compte Cloudflare",
				link: "Installer sur Cloudflare (en anglais)",
			},
			{
				name: "Votre serveur",
				share: "Avec toutes les personnes invitées",
				need: "Linux, Docker et un nom de domaine",
				cost: "Votre hébergement",
				data: "Sur votre serveur",
				link: "Installer avec Docker (en anglais)",
			},
		],
	},
	android: {
		topic: "Android 8 et plus · iPhone",
		title: "Votre liste vous suit partout.",
		body: "Téléchargez l’application, ouvrez-la et choisissez <b>Seulement sur ce téléphone</b> ou <b>Avec mon serveur</b>. Elle signale les nouvelles versions et les installe quand vous le demandez.",
		more: "Tout sur l’application Android",
		ios: "<b>Vous avez un iPhone ?</b> Ouvrez votre serveur dans Safari, touchez Partager, puis « Sur l’écran d’accueil ». Pairlist s’ouvre alors comme une application. Les rappels selon le lieu n’existent que sur Android.",
		alt: "Les tâches du jour dans l’application Android de Pairlist en mode sombre",
	},
	end: {
		title: "Gratuit. Sans limites.",
		body: "Autant de personnes, de projets et de tâches que vous voulez, avec toutes les fonctions. Il n’y a pas d’offre payante. Vous payez seulement votre hébergement et, si vous dictez vos tâches, le service vocal de votre choix.",
	},
};

const es: typeof en = {
	title: "Pairlist: app para organizar tareas, gratis y open source",
	description:
		"Organiza tu día o comparte listas con quienes viven contigo. Gratis y open source, con recordatorios. En tu teléfono o en tu propio servidor.",
	hero: {
		tagline: ["Tu lista de tareas,", "personal o compartida."],
		lead: "Guarda tu lista personal para ti y comparte la compra, la limpieza y los planes con tu pareja, tu familia o tus compañeros de piso. <mark>Gratis y open source</mark>, en tu teléfono o en tu propio servidor.",
		note: "Una persona lo instala. Los demás solo inician sesión.",
		scroll: "Desplázate para ver más",
		desktop: "Pairlist en el navegador con las tareas de hoy de Alex y Sam",
		phone: "Lista de la compra compartida en Pairlist en un teléfono",
	},
	features: [
		{
			topic: "Fecha, proyecto y prioridad al escribir",
			title: "Basta con una línea.",
			body: [
				"Escribe «Comprar leche mañana 8:00 p1 #Compra» y Pairlist pone la fecha, el recordatorio, la prioridad y el proyecto. Añade etiquetas y secciones con @ y /.",
			],
		},
		{
			topic: "Dictar tareas",
			title: "Solo dilo.",
			body: [
				"Mantén pulsado el botón de añadir y di: «Comprar leche, recoger la ropa y llamar a mamá mañana». Pairlist convierte una grabación en tres tareas. Revisa cada línea y añádelas todas a la vez.",
				"La entrada por voz usa tu propia clave de API en {voice}el servicio de voz que elijas{/}, por ejemplo, OpenRouter u OpenAI. Pairlist no cobra comisión.",
			],
		},
		{
			topic: "Listas de tareas compartidas",
			title: "¿Quién reserva el tren?",
			body: [
				"Comparte una lista de tareas con tu pareja, tu familia o tus compañeros de piso y mantén privada tu bandeja de entrada. Asigna una tarea a una persona o déjala abierta para todos.",
				"Todos pueden editar, mover y completar tareas. Añade un comentario, pega una captura o adjunta los billetes.",
			],
			link: "Cómo funcionan las listas compartidas",
		},
		{
			topic: "Recordatorios por hora y ubicación",
			title: "Recuérdamelo en la tienda.",
			body: [
				"Recibe un recordatorio al llegar a un lugar o al salir. Completa, programa o pospón la tarea desde la notificación. Los recordatorios por lugar necesitan la app para Android y los servicios de Google Play.",
				"El navegador te avisa a la hora que elijas. Las tareas del hogar se pueden repetir, incluso el último viernes de cada mes.",
			],
		},
		{
			topic: "Funciona sin conexión",
			title: "También sin cobertura en el súper.",
			body: [
				"Marca tareas como completadas sin conexión. El navegador y la app para Android se sincronizan cuando vuelves a estar en línea y te avisan si hay cambios contradictorios.",
				"Dos widgets ponen tu lista y un botón para añadir tareas en la pantalla de inicio de Android.",
			],
			link: "Qué hace la app para Android",
		},
	],
	demo: {
		entry: { words: ["Comprar leche", "mañana", "8:00", "p1", "#Compra"], date: "Mañana", project: "Compra" },
		voice: {
			lines: ["«Comprar leche,", "recoger la ropa", "y llamar a mamá mañana»"],
			tasks: ["Comprar leche", "Recoger la ropa", "Llamar a mamá"],
			date: "Mañana",
			add: "Añadir 3 tareas",
			added: "3 tareas añadidas",
		},
		share: { project: "Viaje de verano", task: "Reservar los billetes", assign: "Asignar a" },
		remind: {
			now: "ahora",
			task: "Comprar leche",
			place: "Al llegar: supermercado",
			actions: ["Completar", "Programar", "Posponer"],
			done: "Completada",
		},
		sync: { project: "Compra", offline: "Sin conexión", online: "De nuevo en línea", devices: ["Teléfono", "Navegador"], task: "Leche de avena" },
		replay: "Repetir la animación",
	},
	themes: {
		topic: "Apariencia",
		title: ["Siete temas.", "Claro u oscuro."],
		body: "Cada tema tiene sus colores y su tipografía. Elige uno en el menú de tu cuenta y se aplicará a todos tus dispositivos, incluso al icono de Android. El modo claro u oscuro se elige en cada dispositivo.",
		pick: "Ver un tema",
		mode: "Ver el modo",
		light: "Claro",
		dark: "Oscuro",
		alt: "Pairlist con el tema {theme}",
	},
	more: {
		topic: "Proyectos, subtareas y filtros",
		title: "Hazlo tuyo.",
		items: [
			[
				"Proyectos, subtareas y filtros",
				"Marca favoritos, busca proyectos y arrástralos a su sitio. Los proyectos admiten cuatro niveles y las subtareas, todos los que quieras. Organiza las tareas por sección, prioridad o etiqueta y usa filtros para acotar la lista.",
			],
			[
				"Atajos, edición en bloque y actividad",
				"Haz clic derecho o pulsa la tecla del punto para abrir el menú de una tarea. Mueve, duplica, copia, elimina o cambia varias tareas a la vez. Pulsa ? para ver los atajos y Z para deshacer. La actividad muestra quién hizo qué y cuándo.",
			],
			[
				"Seis idiomas",
				"Pairlist está en español, inglés, alemán, francés, italiano y neerlandés. La entrada rápida entiende inglés además de tu idioma.",
			],
			[
				"Importar desde Todoist",
				"Importa tus proyectos desde una copia de seguridad ZIP o archivos CSV. Primero revisas las fechas y puedes deshacer la importación durante 15 minutos.",
			],
		],
		importLink: "Cómo funciona la importación (en inglés)",
		guide: "Leer la guía de uso (en inglés)",
	},
	setup: {
		topic: "Tres formas de usarla",
		title: "Tu teléfono, Cloudflare o tu propio servidor.",
		lead: "¿Solo para ti? La app para Android no necesita servidor ni cuenta. Para compartir listas, una persona instala un servidor. Los demás solo inician sesión.",
		labels: { share: "Compartir", need: "Necesitas", cost: "Coste", data: "Tus datos" },
		ways: [
			{
				name: "Solo tu teléfono",
				share: "No sin un servidor",
				need: "Android 8 o posterior",
				cost: "Gratis",
				data: "En tu teléfono",
				link: "Instalar la app para Android",
			},
			{
				name: "Cloudflare",
				share: "Con todas las personas que invites",
				need: "Cuentas gratuitas de Cloudflare y GitHub, sin terminal",
				cost: "Plan gratuito, con límites diarios",
				data: "En tu cuenta de Cloudflare",
				link: "Instalar en Cloudflare (en inglés)",
			},
			{
				name: "Tu servidor",
				share: "Con todas las personas que invites",
				need: "Linux, Docker y un dominio",
				cost: "Tu alojamiento",
				data: "En tu servidor",
				link: "Instalar con Docker (en inglés)",
			},
		],
	},
	android: {
		topic: "Android 8 o posterior · iPhone",
		title: "Lleva tu lista contigo.",
		body: "Descarga la app, ábrela y elige <b>Solo en este teléfono</b> o <b>Con mi servidor</b>. Te avisa de las versiones nuevas y las instala cuando se lo pides.",
		more: "Todo sobre la app para Android",
		ios: "<b>¿Tienes un iPhone?</b> Abre tu servidor en Safari, toca «Compartir» y elige «Añadir a pantalla de inicio». Pairlist se abrirá como una app. Los recordatorios por lugar solo funcionan en Android.",
		alt: "Las tareas de hoy en la app de Pairlist para Android en modo oscuro",
	},
	end: {
		title: "Gratis. Sin límites.",
		body: "Todas las personas, proyectos y tareas que quieras, con todas las funciones. No hay plan de pago. Solo pagas tu alojamiento y, si dictas tareas, el servicio de voz que elijas.",
	},
};

const it: typeof en = {
	title: "Pairlist: app per to-do list, gratuita e open source",
	description:
		"Organizza le tue giornate o condividi le liste con chi vive con te. Gratis e open source, con promemoria. Sul telefono o sul tuo server.",
	hero: {
		tagline: ["La tua to-do list,", "personale o condivisa."],
		lead: "Tieni per te la tua lista personale e condividi spesa, pulizie e progetti con partner, famiglia o coinquilini. <mark>Gratis e open source</mark>, sul tuo telefono o sul tuo server.",
		note: "Una persona configura il server. Gli altri devono solo accedere.",
		scroll: "Scorri per scoprire",
		desktop: "Pairlist nel browser con le attività di oggi di Alex e Sam",
		phone: "Lista della spesa condivisa in Pairlist sul telefono",
	},
	features: [
		{
			topic: "Data, progetto e priorità mentre scrivi",
			title: "Basta una riga.",
			body: [
				"Scrivi “Comprare il latte domani alle 8 p1 #Spesa” e Pairlist imposta data, promemoria, priorità e progetto. Aggiungi etichette e sezioni con @ e /.",
			],
		},
		{
			topic: "Dettare le cose da fare",
			title: "Basta dirlo.",
			body: [
				"Tieni premuto il pulsante più e di’: “Comprare il latte, ritirare le camicie e chiamare mamma domani”. Pairlist trasforma una registrazione in tre attività. Controlla ogni riga, poi aggiungile tutte insieme.",
				"L’input vocale usa la tua chiave API per {voice}il servizio vocale che scegli{/}, per esempio OpenRouter o OpenAI. Pairlist non ci guadagna nulla.",
			],
		},
		{
			topic: "To-do list condivise",
			title: "Chi prenota il treno?",
			body: [
				"Condividi una to-do list con partner, famiglia o coinquilini e tieni privata la tua posta in arrivo. Assegna un’attività a una persona o lasciala aperta a tutti.",
				"Tutti possono modificare, spostare e completare le attività. Aggiungi un commento, incolla uno screenshot o allega i biglietti.",
			],
			link: "Come funzionano le liste condivise",
		},
		{
			topic: "Promemoria in base a ora e luogo",
			title: "Ricordamelo al negozio.",
			body: [
				"Ricevi un promemoria quando arrivi in un luogo o quando te ne vai. Completa, pianifica o posticipa l’attività dalla notifica. I promemoria legati a un luogo richiedono l’app Android e Google Play Services.",
				"Il browser ti avvisa all’ora che scegli. Le faccende di casa possono ripetersi, anche l’ultimo venerdì del mese.",
			],
		},
		{
			topic: "Funziona offline",
			title: "Anche senza campo al supermercato.",
			body: [
				"Spunta le cose da fare senza connessione. Browser e app Android si sincronizzano quando torni online e segnalano le modifiche in conflitto.",
				"Due widget portano la lista e un pulsante per aggiungere attività sulla schermata Home di Android.",
			],
			link: "Che cosa fa l’app Android",
		},
	],
	demo: {
		entry: { words: ["Comprare il latte", "domani", "alle 8", "p1", "#Spesa"], date: "Domani", project: "Spesa" },
		voice: {
			lines: ["“Comprare il latte,", "ritirare le camicie", "e chiamare mamma domani”"],
			tasks: ["Comprare il latte", "Ritirare le camicie", "Chiamare mamma"],
			date: "Domani",
			add: "Aggiungi 3 attività",
			added: "3 attività aggiunte",
		},
		share: { project: "Vacanze estive", task: "Prenotare i biglietti", assign: "Assegna a" },
		remind: {
			now: "adesso",
			task: "Comprare il latte",
			place: "All’arrivo: supermercato",
			actions: ["Completa", "Pianifica", "Posticipa"],
			done: "Completata",
		},
		sync: { project: "Spesa", offline: "Offline", online: "Di nuovo online", devices: ["Telefono", "Browser"], task: "Latte d’avena" },
		replay: "Ripeti l’animazione",
	},
	themes: {
		topic: "Aspetto",
		title: ["Sette temi.", "Chiaro o scuro."],
		body: "Ogni tema ha i suoi colori e il suo carattere. Lo scegli nel menu dell’account e ti segue su tutti i dispositivi, anche nell’icona dell’app su Android. La modalità chiara o scura si imposta su ogni dispositivo.",
		pick: "Anteprima di un tema",
		mode: "Anteprima della modalità",
		light: "Chiaro",
		dark: "Scuro",
		alt: "Pairlist con il tema {theme}",
	},
	more: {
		topic: "Progetti, sottoattività e filtri",
		title: "Personalizza Pairlist.",
		items: [
			[
				"Progetti, sottoattività e filtri",
				"Segna i preferiti, cerca i progetti e trascinali al loro posto. Puoi annidare i progetti fino a quattro livelli e le sottoattività senza limiti. Organizza le attività per sezione, priorità o etichetta e usa i filtri per vedere solo quelle che ti interessano.",
			],
			[
				"Scorciatoie, selezione multipla e cronologia",
				"Fai clic destro o premi il tasto del punto per aprire il menu di un’attività. Sposta, duplica, copia, elimina o modifica più attività insieme. Premi ? per le scorciatoie e Z per annullare. La cronologia mostra chi ha fatto cosa e quando.",
			],
			[
				"Sei lingue",
				"Pairlist è in italiano, inglese, tedesco, francese, spagnolo e olandese. L’inserimento rapido capisce anche l’inglese oltre alla tua lingua.",
			],
			[
				"Importa da Todoist",
				"Importa i tuoi progetti da un backup ZIP o da file CSV. Prima controlli le date e puoi annullare l’importazione per 15 minuti.",
			],
		],
		importLink: "Come funziona l’importazione (in inglese)",
		guide: "Leggi la guida (in inglese)",
	},
	setup: {
		topic: "Tre modi per usare Pairlist",
		title: "Il tuo telefono, Cloudflare o il tuo server.",
		lead: "Solo per te? L’app Android non ha bisogno né di un server né di un account. Per condividere le liste, una persona configura un server. Gli altri devono solo accedere.",
		labels: { share: "Condivisione", need: "Requisiti", cost: "Costo", data: "I tuoi dati" },
		ways: [
			{
				name: "Solo il telefono",
				share: "Non senza un server",
				need: "Android 8 o successivo",
				cost: "Gratis",
				data: "Sul tuo telefono",
				link: "Installa l’app Android",
			},
			{
				name: "Cloudflare",
				share: "Con tutte le persone che inviti",
				need: "Un account gratuito su Cloudflare e uno su GitHub, niente terminale",
				cost: "Piano gratuito, con limiti giornalieri",
				data: "Nel tuo account Cloudflare",
				link: "Installa su Cloudflare (in inglese)",
			},
			{
				name: "Il tuo server",
				share: "Con tutte le persone che inviti",
				need: "Linux, Docker e un dominio",
				cost: "Il tuo hosting",
				data: "Sul tuo server",
				link: "Installa con Docker (in inglese)",
			},
		],
	},
	android: {
		topic: "Da Android 8 · iPhone",
		title: "La tua lista, sempre con te.",
		body: "Scarica l’app, aprila e scegli <b>Solo su questo telefono</b> o <b>Con il mio server</b>. Ti segnala le nuove versioni e le installa quando lo chiedi.",
		more: "Tutto sull’app Android",
		ios: "<b>Hai un iPhone?</b> Apri il tuo server in Safari, tocca Condividi e scegli “Aggiungi alla schermata Home”. Pairlist si aprirà come un’app. I promemoria legati a un luogo funzionano solo su Android.",
		alt: "Le attività di oggi nell’app Android di Pairlist in modalità scura",
	},
	end: {
		title: "Gratis. Senza limiti.",
		body: "Tutte le persone, i progetti e le attività che vuoi, con ogni funzione inclusa. Non esiste un piano a pagamento. Paghi solo il tuo hosting e, se detti le attività, il servizio vocale che scegli.",
	},
};

const nl: typeof en = {
	title: "Pairlist: gratis opensource-to-do-lijst voor web & Android",
	description:
		"Plan je dag alleen of deel lijsten met je huisgenoten. Gratis en open source, met herinneringen en spraakinvoer. Op je telefoon of op je eigen server.",
	hero: {
		tagline: ["Je to-do-lijst,", "alleen of samen."],
		lead: "Houd je eigen takenlijst voor jezelf en deel boodschappen, klusjes en plannen met je partner, gezin of huisgenoten. <mark>Gratis en open source</mark>, op je telefoon of je eigen server.",
		note: "Eén persoon stelt het in. De rest logt gewoon in.",
		scroll: "Scroll verder",
		desktop: "Pairlist in de browser met de taken van vandaag van Alex en Sam",
		phone: "Gedeelde boodschappenlijst in Pairlist op een telefoon",
	},
	features: [
		{
			topic: "Datum, project en prioriteit typen",
			title: "Eén regel is genoeg.",
			body: [
				"Typ ‘Melk kopen morgen 8 uur p1 #Boodschappen’ en Pairlist stelt datum, herinnering, prioriteit en project in. Labels en secties voeg je toe met @ en /.",
			],
		},
		{
			topic: "Taken inspreken",
			title: "Zeg het gewoon.",
			body: [
				"Houd de plusknop ingedrukt en zeg: ‘Melk kopen, overhemden ophalen en morgen mama bellen.’ Pairlist maakt van één opname drie taken. Controleer elke regel en voeg ze in één keer toe.",
				"Spraakinvoer gebruikt je eigen API-sleutel bij {voice}een spraakdienst naar keuze{/}, zoals OpenRouter of OpenAI. Pairlist verdient er niets aan.",
			],
		},
		{
			topic: "Gedeelde to-do-lijsten",
			title: "Wie boekt de trein?",
			body: [
				"Deel een to-do-lijst met je partner, gezin of huisgenoten en houd je eigen inbox privé. Wijs een taak aan één persoon toe of laat hem open voor iedereen.",
				"Iedereen kan taken bewerken, verplaatsen en afvinken. Voeg een opmerking toe, plak een screenshot of voeg de tickets als bijlage toe.",
			],
			link: "Zo werken gedeelde lijsten",
		},
		{
			topic: "Herinneringen op tijdstip en locatie",
			title: "Herinner me eraan bij de winkel.",
			body: [
				"Krijg een herinnering als je ergens aankomt of vertrekt. Voltooien, plannen of uitstellen doe je direct in de melding. Herinneringen op een locatie vereisen de Android-app en Google Play-services.",
				"De browser stuurt een melding op het gekozen tijdstip. Klusjes kunnen zich herhalen, ook op de laatste vrijdag van de maand.",
			],
		},
		{
			topic: "Werkt offline",
			title: "Ook zonder bereik in de supermarkt.",
			body: [
				"Vink taken af zonder verbinding. De browser en de Android-app synchroniseren zodra je weer online bent en melden tegenstrijdige wijzigingen.",
				"Twee widgets zetten je lijst en een knop om snel taken toe te voegen op je Android-startscherm.",
			],
			link: "Wat de Android-app kan",
		},
	],
	demo: {
		entry: { words: ["Melk kopen", "morgen", "8 uur", "p1", "#Boodschappen"], date: "Morgen", project: "Boodschappen" },
		voice: {
			lines: ["‘Melk kopen,", "overhemden ophalen", "en morgen mama bellen.’"],
			tasks: ["Melk kopen", "Overhemden ophalen", "Mama bellen"],
			date: "Morgen",
			add: "3 taken toevoegen",
			added: "3 taken toegevoegd",
		},
		share: { project: "Zomervakantie", task: "Treintickets boeken", assign: "Toewijzen aan" },
		remind: {
			now: "nu",
			task: "Melk kopen",
			place: "Bij aankomst: supermarkt",
			actions: ["Voltooien", "Plannen", "Uitstellen"],
			done: "Voltooid",
		},
		sync: { project: "Boodschappen", offline: "Offline", online: "Weer online", devices: ["Telefoon", "Browser"], task: "Havermelk" },
		replay: "Animatie opnieuw afspelen",
	},
	themes: {
		topic: "Weergave",
		title: ["Zeven thema’s.", "Licht of donker."],
		body: "Elk thema heeft eigen kleuren en een eigen lettertype. Je kiest het in je accountmenu en het volgt je op al je apparaten, tot en met het Android-icoon. Licht of donker stel je per apparaat in.",
		pick: "Thema bekijken",
		mode: "Modus bekijken",
		light: "Licht",
		dark: "Donker",
		alt: "Pairlist in het thema {theme}",
	},
	more: {
		topic: "Projecten, subtaken en filters",
		title: "Richt Pairlist in zoals je wilt.",
		items: [
			[
				"Projecten, subtaken en filters",
				"Markeer favorieten, zoek projecten en sleep ze op hun plek. Projecten kun je vier niveaus diep nesten, subtaken zo diep als je wilt. Orden op sectie, prioriteit of label en gebruik filters om de lijst te beperken.",
			],
			[
				"Sneltoetsen, bulkbewerking en activiteit",
				"Klik met rechts of druk op de punttoets voor het menu van een taak. Verplaats, dupliceer, kopieer, verwijder of wijzig meerdere taken tegelijk. Druk op ? voor de sneltoetsen en op Z om je laatste actie ongedaan te maken. Bij Activiteit zie je wie wat deed en wanneer.",
			],
			[
				"Zes talen",
				"Pairlist is er in het Nederlands, Engels, Duits, Frans, Spaans en Italiaans. Snelle invoer begrijpt naast je eigen taal altijd Engels.",
			],
			[
				"Importeren uit Todoist",
				"Importeer je projecten uit een back-up (ZIP) of uit CSV-bestanden. Je controleert eerst de datums en kunt de import 15 minuten lang ongedaan maken.",
			],
		],
		importLink: "Zo werkt de import (in het Engels)",
		guide: "Lees de handleiding (in het Engels)",
	},
	setup: {
		topic: "Drie manieren om het te gebruiken",
		title: "Je telefoon, Cloudflare of je eigen server.",
		lead: "Alleen voor jezelf? De Android-app heeft geen server en geen account nodig. Om lijsten te delen stelt één persoon een server in. De rest logt gewoon in.",
		labels: { share: "Delen", need: "Je hebt nodig", cost: "Kosten", data: "Je gegevens" },
		ways: [
			{
				name: "Alleen je telefoon",
				share: "Niet zonder server",
				need: "Android 8 of nieuwer",
				cost: "Gratis",
				data: "Op je telefoon",
				link: "Android-app installeren",
			},
			{
				name: "Cloudflare",
				share: "Met iedereen die je uitnodigt",
				need: "Gratis accounts bij Cloudflare en GitHub, geen terminal",
				cost: "Gratis abonnement met daglimieten",
				data: "In je Cloudflare-account",
				link: "Cloudflare instellen (in het Engels)",
			},
			{
				name: "Je eigen server",
				share: "Met iedereen die je uitnodigt",
				need: "Linux, Docker en een domeinnaam",
				cost: "Je hosting",
				data: "Op je server",
				link: "Instellen met Docker (in het Engels)",
			},
		],
	},
	android: {
		topic: "Vanaf Android 8 · iPhone",
		title: "Je lijst altijd bij je.",
		body: "Download de app, open hem en kies <b>Alleen op deze telefoon</b> of <b>Met mijn server</b>. De app meldt nieuwe versies en installeert ze als je dat wilt.",
		more: "Alles over de Android-app",
		ios: "<b>Heb je een iPhone?</b> Open je server in Safari, tik op Deel en kies ‘Zet op beginscherm’. Pairlist opent dan als een app. Herinneringen op een locatie werken alleen op Android.",
		alt: "De taken van vandaag in de Android-app van Pairlist in donkere modus",
	},
	end: {
		title: "Gratis. Zonder limieten.",
		body: "Zoveel personen, projecten en taken als je wilt, met alle functies. Er is geen betaald abonnement. Je betaalt alleen je eigen hosting en, als je taken inspreekt, de spraakdienst die je kiest.",
	},
};

export default { en, de, fr, es, it, nl };
