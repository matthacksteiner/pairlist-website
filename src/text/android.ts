// {shared}, {places}, {guide} and {releases} in the texts become links.
const en = {
	title: "To-do list app for Android, no account needed | Pairlist",
	description:
		"Tasks, widgets, voice input and reminders when you arrive at a place. Keep everything on your phone without an account, or connect your own server.",
	h1: "A to-do list for Android that needs no account",
	lead: "Install it, choose “Only on this phone” and start typing. Your tasks stay on your phone. Want to share lists later? Connect the app to your own server.",
	image: "Today in the Pairlist Android app in dark mode",
	sections: [
		{
			title: "Works without an account or a server",
			html: `<p>Tasks, projects, subtasks, recurring tasks, the calendar, filters, reminders, comments and attachments all work on the phone alone. There are no ads and no paid version.</p>
<p>Sharing lists and syncing with other devices need a server. You can {shared}connect one later{/}; tasks you created before stay on the phone.</p>`,
		},
		{
			title: "Reminders at a time or a place",
			html: `<p>Adding a time to a task sets a reminder. It rings like an alarm clock, on time, and offers Complete, Schedule and Snooze right in the notification.</p>
<p>Or pick a place: the app reminds you when you arrive there or leave. Your phone checks this itself. Your location is never sent to the Pairlist server. Location reminders need Google Play services and access to your location all the time. {places}How location reminders work and why some do not arrive{/}.</p>`,
		},
		{
			title: "Widgets and quick task entry",
			html: `<ul><li>The list widget shows your next tasks on the home screen.</li><li>The small widget is a button for a new task.</li><li>Share a link or text from any app to Pairlist and it becomes a task.</li></ul>`,
		},
		{
			title: "Add tasks by voice",
			html: `<p>Hold the plus button and say everything at once. Pairlist writes one line per task, with a date and priority, and adds nothing before you have checked it. To set this up, enter your speech service’s API key once. The app has no speech service of its own.</p>`,
		},
		{
			id: "install",
			title: "Install it in five steps",
			html: `<ol><li>Download the APK with the button above.</li><li>Open the file. Android asks whether your browser may install apps: allow it.</li><li>Open Pairlist and swipe through or skip the introduction.</li><li>Choose <b>Only on this phone</b>. If someone in your household already runs a server, choose <b>With my server</b> and enter its address.</li><li>Allow notifications so reminders reach you.</li></ol>
<p>Pairlist is not on Google Play. The app looks for new versions on GitHub once a day and installs one when you tap Update. {releases}All versions and what changed{/}.</p>`,
		},
		{
			title: "Not on Google Play: can you trust the APK?",
			html: `<p>For now, Pairlist is published only on GitHub. All releases are signed with the same key, and Android refuses an update signed with a different one. Before installing an update, the app also checks that the file arrived unchanged.</p>
<p>You still have to trust the developer, as with any app. The {repository}source code{/} is public, so you can read it or build the APK yourself.</p>`,
		},
		{
			title: "Backups and moving to a new phone",
			html: `<p>If Android backup is on, you can transfer up to 25 MiB of task data to a new phone. You can also save everything to a file under <b>Lists → Settings → Export data</b>, attachments included, and import it on another phone.</p>
<p>Do not uninstall the app before you have a backup: tasks that exist only on the phone would be gone.</p>`,
		},
	],
	end: { title: "Your list, on your phone.", body: "Free, open source and without an account. The demo shows the web version, which works the same way." },
};

const de: typeof en = {
	title: "To-do-App für Android ohne Anmeldung | Pairlist",
	description:
		"Aufgaben, Widgets, Spracheingabe und Erinnerungen, wenn du an einem Ort ankommst. Alles bleibt auf dem Handy, ohne Konto, oder auf deinem Server.",
	h1: "Die To-do-App für Android, ganz ohne Konto",
	lead: "Installieren, „Nur auf diesem Handy“ wählen, lostippen. Deine Aufgaben bleiben auf dem Handy. Willst du später Listen teilen, verbindest du die App mit deinem eigenen Server.",
	image: "Die heutigen Aufgaben in der Android-App von Pairlist im dunklen Modus",
	sections: [
		{
			title: "Läuft ohne Konto und ohne Server",
			html: `<p>Aufgaben, Projekte, Unteraufgaben, Wiederholungen, Kalender, Filter, Erinnerungen, Kommentare und Anhänge funktionieren auf dem Handy allein. Werbung oder eine Bezahlversion gibt es nicht.</p>
<p>Zum Teilen und für den Abgleich mit anderen Geräten brauchst du einen Server. Den kannst du {shared}später verbinden{/}. Aufgaben, die du vorher angelegt hast, bleiben dabei auf dem Handy.</p>`,
		},
		{
			title: "Erinnerungen nach Uhrzeit oder Ort",
			html: `<p>Steht in der Aufgabe eine Uhrzeit, erinnert dich die App daran. Das Handy klingelt pünktlich wie ein Wecker, und in der Benachrichtigung kannst du die Aufgabe gleich erledigen, planen oder schlummern lassen.</p>
<p>Oder du wählst einen Ort: Die App erinnert dich, wenn du dort ankommst oder ihn verlässt. Das prüft dein Handy selbst, deine Position geht nie an den Pairlist-Server. Dafür brauchst du Google-Play-Dienste und musst den Standort dauerhaft freigeben. {places}So funktionieren Standort-Erinnerungen, und darum kommen manche nicht an{/}.</p>`,
		},
		{
			title: "Widgets und schnelle Eingabe",
			html: `<ul><li>Das Listen-Widget zeigt deine nächsten Aufgaben auf dem Startbildschirm.</li><li>Das kleine Widget ist ein Button für eine neue Aufgabe.</li><li>Teile einen Link oder Text aus einer anderen App mit Pairlist, und er wird zur Aufgabe.</li></ul>`,
		},
		{
			title: "Aufgaben einsprechen",
			html: `<p>Halte den Plus-Button gedrückt und sag alles auf einmal. Pairlist schreibt pro Aufgabe eine Zeile, mit Datum und Priorität, und speichert erst, wenn du sie geprüft hast. Dafür trägst du einmal den API-Key eines Sprachdienstes ein. Einen eigenen Sprachdienst hat die App nicht.</p>`,
		},
		{
			id: "install",
			title: "In fünf Schritten installiert",
			html: `<ol><li>Lade die APK über den Button oben herunter.</li><li>Öffne die Datei. Android fragt, ob dein Browser Apps installieren darf: erlaube es.</li><li>Öffne Pairlist und wisch durch die Einführung oder überspring sie.</li><li>Wähle <b>Nur auf diesem Handy</b>. Betreibt schon jemand bei euch einen Server, wähle <b>Mit meinem Server</b> und gib die Adresse ein.</li><li>Erlaube Benachrichtigungen, damit dich Erinnerungen erreichen.</li></ol>
<p>Bei Google Play gibt es Pairlist nicht. Die App sucht einmal am Tag auf GitHub nach neuen Versionen und installiert sie, wenn du auf „Aktualisieren“ tippst. {releases}Alle Versionen und Änderungen (Englisch){/}.</p>`,
		},
		{
			title: "Nicht bei Google Play: Kannst du der APK trauen?",
			html: `<p>Pairlist gibt es vorerst nur auf GitHub. Alle Versionen sind mit demselben Schlüssel signiert, und ein Update mit einem anderen Schlüssel lehnt Android ab. Vor jedem Update prüft die App außerdem, ob die Datei unverändert angekommen ist.</p>
<p>Dem Entwickler musst du trotzdem vertrauen, wie bei jeder App. Der {repository}Quellcode{/} ist öffentlich. Du kannst ihn lesen oder die APK selbst bauen.</p>`,
		},
		{
			title: "Backup und neues Handy",
			html: `<p>Ist das Android-Backup eingeschaltet, ziehen deine Aufgaben auf ein neues Handy mit um (bis 25 MiB). Unter <b>Listen → Einstellungen → Daten exportieren</b> speicherst du außerdem alles samt Anhängen in eine Datei und importierst sie auf einem anderen Handy.</p>
<p>Deinstalliere die App nicht, bevor du ein Backup hast: Aufgaben, die nur auf dem Handy liegen, wären dann weg.</p>`,
		},
	],
	end: { title: "Deine Liste, auf deinem Handy.", body: "Kostenlos, Open Source und ohne Konto. Die Demo zeigt die Web-Version, die genauso funktioniert." },
};

const fr: typeof en = {
	title: "Application to-do list Android sans compte | Pairlist",
	description:
		"Tâches, widgets, saisie vocale et rappels à l’arrivée dans un lieu. Tout reste sur votre téléphone, sans compte, ou sur votre propre serveur.",
	h1: "Une to-do list Android, sans créer de compte",
	lead: "Installez-la, choisissez « Seulement sur ce téléphone » et saisissez votre première tâche. Vos tâches restent sur votre téléphone. Envie de partager des listes plus tard ? Connectez l’application à votre propre serveur.",
	image: "Les tâches du jour dans l’application Android de Pairlist en mode sombre",
	sections: [
		{
			title: "Fonctionne sans compte ni serveur",
			html: `<p>Tâches, projets, sous-tâches, répétitions, calendrier, filtres, rappels, commentaires et pièces jointes fonctionnent sur le téléphone seul. Il n’y a ni publicité ni version payante.</p>
<p>Pour partager des listes ou synchroniser vos tâches avec d’autres appareils, il faut un serveur. Vous pouvez {shared}en connecter un plus tard{/}. Les tâches créées avant restent sur le téléphone.</p>`,
		},
		{
			title: "Des rappels selon l’heure ou le lieu",
			html: `<p>Indiquez une heure dans la tâche pour créer un rappel. Il sonne à l’heure, comme un réveil, et vous pouvez terminer ou planifier la tâche, ou reporter le rappel depuis la notification.</p>
<p>Vous pouvez aussi choisir un lieu : l’application vous prévient quand vous y arrivez ou quand vous en partez. Votre téléphone détecte lui-même vos arrivées et vos départs. Votre position n’est jamais envoyée au serveur Pairlist. Il faut les services Google Play et un accès permanent à votre position. {places}Comment fonctionnent ces rappels et pourquoi certains n’arrivent pas (en anglais){/}.</p>`,
		},
		{
			title: "Widgets et ajout rapide",
			html: `<ul><li>Le widget de liste affiche vos prochaines tâches sur l’écran d’accueil.</li><li>Le petit widget est un bouton pour ajouter une tâche.</li><li>Partagez un lien ou un texte depuis une autre application vers Pairlist : il devient une tâche.</li></ul>`,
		},
		{
			title: "Dictez vos tâches",
			html: `<p>Maintenez le bouton plus enfoncé et dictez toutes vos tâches d’un coup. Pairlist écrit une ligne par tâche, avec la date et la priorité, et n’ajoute rien avant votre validation. Il suffit d’entrer une fois la clé API d’un service vocal. L’application n’a pas de service vocal intégré.</p>`,
		},
		{
			id: "install",
			title: "Installation en cinq étapes",
			html: `<ol><li>Téléchargez l’APK avec le bouton ci-dessus.</li><li>Ouvrez le fichier. Android demande si votre navigateur peut installer des applications : autorisez-le.</li><li>Ouvrez Pairlist et faites défiler les écrans de présentation ou passez directement à la suite.</li><li>Choisissez <b>Seulement sur ce téléphone</b>. Si quelqu’un chez vous gère déjà un serveur, choisissez <b>Avec mon serveur</b> et entrez son adresse.</li><li>Autorisez les notifications pour recevoir vos rappels.</li></ol>
<p>Pairlist n’est pas sur Google Play. L’application cherche une nouvelle version sur GitHub une fois par jour et l’installe quand vous le demandez. {releases}Toutes les versions et leurs nouveautés (en anglais){/}.</p>`,
		},
		{
			title: "Pas sur Google Play : peut-on se fier à l’APK ?",
			html: `<p>Pour l’instant, Pairlist est publié uniquement sur GitHub. Toutes les versions sont signées avec la même clé, et Android refuse une mise à jour signée avec une autre. Avant chaque mise à jour, l’application vérifie aussi que le fichier est arrivé intact.</p>
<p>Comme pour toute application, vous devez faire confiance au développeur. Le {repository}code source{/} est public : vous pouvez le lire ou compiler l’APK vous-même.</p>`,
		},
		{
			title: "Sauvegarde et nouveau téléphone",
			html: `<p>Si la sauvegarde Android est activée, vos tâches vous suivent sur un nouveau téléphone, jusqu’à 25 Mio. Vous pouvez aussi tout enregistrer dans un fichier, pièces jointes comprises, avec <b>Listes → Paramètres → Exporter les données</b>, puis l’importer sur un autre téléphone.</p>
<p>Ne désinstallez pas l’application avant d’avoir une sauvegarde : les tâches qui n’existent que sur le téléphone seraient perdues.</p>`,
		},
	],
	end: { title: "Votre liste, sur votre téléphone.", body: "Gratuite, open source et sans compte. La démo montre la version web, qui fonctionne de la même façon." },
};

const es: typeof en = {
	title: "App de tareas y recordatorios para Android | Pairlist",
	description:
		"Tareas, widgets, entrada por voz y recordatorios al llegar a un lugar. Guarda todo en tu teléfono sin cuenta o conecta la app a tu propio servidor.",
	h1: "Tareas y recordatorios en Android, sin cuenta",
	lead: "Instálala, elige «Solo en este teléfono» y empieza a escribir. Tus tareas se quedan en el teléfono. ¿Quieres compartir listas más adelante? Conecta la app a tu propio servidor.",
	image: "Las tareas de hoy en la app de Pairlist para Android en modo oscuro",
	sections: [
		{
			title: "Funciona sin cuenta y sin servidor",
			html: `<p>Tareas, proyectos, subtareas, repeticiones, calendario, filtros, recordatorios, comentarios y archivos adjuntos funcionan solo con el teléfono. No hay anuncios ni versión de pago.</p>
<p>Para compartir listas o sincronizar con otros dispositivos hace falta un servidor. Puedes {shared}conectar uno más tarde{/}. Las tareas que ya tenías se quedan en el teléfono.</p>`,
		},
		{
			title: "Recordatorios a una hora o en un lugar",
			html: `<p>Si indicas una hora en la tarea, se crea un recordatorio. Suena puntual, como un despertador, y desde la notificación puedes completar, programar o posponer la tarea.</p>
<p>También puedes elegir un lugar: la app te avisa cuando llegas o cuando te vas. Lo comprueba el propio teléfono y tu posición nunca se envía al servidor de Pairlist. Necesita los servicios de Google Play y acceso permanente a tu ubicación. {places}Cómo funcionan estos recordatorios y por qué a veces no llegan (en inglés){/}.</p>`,
		},
		{
			title: "Widgets y entrada rápida",
			html: `<ul><li>El widget de lista muestra tus próximas tareas en la pantalla de inicio.</li><li>El widget pequeño es un botón para añadir una tarea.</li><li>Comparte un enlace o un texto de otra app con Pairlist y se convierte en una tarea.</li></ul>`,
		},
		{
			title: "Dicta tus tareas",
			html: `<p>Mantén pulsado el botón de añadir y dilo todo de una vez. Pairlist escribe una línea por tarea, con fecha y prioridad, y no guarda nada hasta que lo revisas. Para ello, solo tienes que introducir una vez la clave de API de un servicio de voz. La app no tiene un servicio de voz propio.</p>`,
		},
		{
			id: "install",
			title: "Instálala en cinco pasos",
			html: `<ol><li>Descarga el APK con el botón de arriba.</li><li>Abre el archivo. Android pregunta si tu navegador puede instalar apps: permítelo.</li><li>Abre Pairlist y desliza para ver la introducción o sáltatela.</li><li>Elige <b>Solo en este teléfono</b>. Si alguien de tu casa ya tiene un servidor, elige <b>Con mi servidor</b> e introduce su dirección.</li><li>Permite las notificaciones para recibir los recordatorios.</li></ol>
<p>Pairlist no está en Google Play. La app busca versiones nuevas en GitHub una vez al día y las instala cuando pulsas «Actualizar». {releases}Todas las versiones (en inglés){/}.</p>`,
		},
		{
			title: "No está en Google Play: ¿es fiable el APK?",
			html: `<p>Por ahora, Pairlist solo se publica en GitHub. Todas las versiones están firmadas con la misma clave, y Android rechaza una actualización firmada con otra. Antes de actualizarse, la app también comprueba que el archivo ha llegado sin cambios.</p>
<p>Aun así, tienes que confiar en quien la desarrolla, como con cualquier app. El {repository}código fuente{/} es público: puedes leerlo o compilar el APK por tu cuenta.</p>`,
		},
		{
			title: "Copia de seguridad y teléfono nuevo",
			html: `<p>Si la copia de seguridad de Android está activada, tus tareas pasan al teléfono nuevo (hasta 25 MiB). También puedes guardarlo todo en un archivo, adjuntos incluidos, en <b>Listas → Ajustes → Exportar datos</b> e importarlo en otro teléfono.</p>
<p>No desinstales la app sin tener una copia: las tareas que solo están en el teléfono se perderían.</p>`,
		},
	],
	end: { title: "Tu lista, en tu teléfono.", body: "Gratis, open source y sin cuenta. La demo muestra la versión web, que funciona igual." },
};

const it: typeof en = {
	title: "App promemoria e to-do list per Android | Pairlist",
	description:
		"Promemoria in base all’ora o al luogo, widget, input vocale e liste di cose da fare. Usa l’app sul telefono senza account o collegala al tuo server.",
	h1: "Promemoria e to-do list su Android, senza account",
	lead: "Installala, scegli “Solo su questo telefono” e comincia a scrivere. Le tue attività restano sul telefono. Vuoi condividere le liste più avanti? Collega l’app al tuo server.",
	image: "Le attività di oggi nell’app Android di Pairlist in modalità scura",
	sections: [
		{
			title: "Promemoria in base all’ora o al luogo",
			html: `<p>Scrivi “Chiamare Luca domani alle 15” e il promemoria è pronto. Suona puntuale, come una sveglia, e dalla notifica puoi completare, pianificare o posticipare l’attività. I promemoria possono ripetersi ogni giorno, ogni settimana o l’ultimo venerdì del mese.</p>
<p>Puoi anche scegliere un luogo: l’app ti avvisa quando arrivi o quando te ne vai. Il controllo avviene sul telefono. La tua posizione non viene mai inviata al server di Pairlist. Servono Google Play Services e l’accesso continuo alla posizione. {places}Come funzionano questi promemoria (in inglese){/}.</p>`,
		},
		{
			title: "Funziona senza account e senza server",
			html: `<p>Attività, progetti, sottoattività, ripetizioni, calendario, filtri, promemoria, commenti e allegati funzionano con il solo telefono. Non ci sono pubblicità né versioni a pagamento.</p>
<p>Per condividere le liste o sincronizzare le attività con altri dispositivi serve un server. Puoi {shared}collegarne uno più avanti{/}. Le attività create prima restano sul telefono.</p>`,
		},
		{
			title: "Widget e inserimento rapido",
			html: `<ul><li>Il widget della lista mostra le prossime attività sulla schermata Home.</li><li>Il widget piccolo è un pulsante per aggiungere un’attività.</li><li>Condividi un link o un testo da un’altra app con Pairlist e diventa un’attività.</li></ul>`,
		},
		{
			title: "Detta le cose da fare",
			html: `<p>Tieni premuto il pulsante più e di’ tutto in una volta. Pairlist scrive una riga per ogni attività, con data e priorità, e non aggiunge nulla finché non hai controllato tutto. Per farlo inserisci una volta la chiave API di un servizio vocale. L’app non ne ha uno suo.</p>`,
		},
		{
			id: "install",
			title: "Installazione in cinque passi",
			html: `<ol><li>Scarica l’APK con il pulsante qui sopra.</li><li>Apri il file. Quando Android te lo chiede, autorizza il browser a installare app.</li><li>Apri Pairlist e scorri o salta l’introduzione.</li><li>Scegli <b>Solo su questo telefono</b>. Se a casa qualcuno gestisce già un server, scegli <b>Con il mio server</b> e inserisci l’indirizzo.</li><li>Consenti le notifiche per ricevere i promemoria.</li></ol>
<p>Pairlist non è su Google Play. L’app cerca nuove versioni su GitHub una volta al giorno e le installa quando tocchi Aggiorna. {releases}Tutte le versioni (in inglese){/}.</p>`,
		},
		{
			title: "Non è su Google Play: ci si può fidare dell’APK?",
			html: `<p>Per ora Pairlist è pubblicata solo su GitHub. Tutte le versioni sono firmate con la stessa chiave e Android rifiuta un aggiornamento firmato con una chiave diversa. Prima di aggiornarsi, l’app controlla anche che il file sia arrivato intatto.</p>
<p>Devi comunque fidarti di chi la sviluppa, come per ogni app. Il {repository}codice sorgente{/} è pubblico: puoi leggerlo o compilare l’APK da solo.</p>`,
		},
		{
			title: "Backup e nuovo telefono",
			html: `<p>Se il backup di Android è attivo, le attività vengono trasferite sul nuovo telefono, fino a un massimo di 25 MiB. Puoi anche salvare tutto in un file, allegati compresi, da <b>Elenchi → Impostazioni → Esporta dati</b> e importarlo su un altro telefono.</p>
<p>Non disinstallare l’app prima di avere un backup: le attività che esistono solo sul telefono andrebbero perse.</p>`,
		},
	],
	end: { title: "La tua lista, sul tuo telefono.", body: "Gratis, open source e senza account. La demo mostra la versione web, che funziona allo stesso modo." },
};

const nl: typeof en = {
	title: "Takenlijst-app voor Android zonder account | Pairlist",
	description:
		"Taken, widgets, spraakinvoer en herinneringen als je ergens aankomt. Bewaar alles zonder account op je telefoon of verbind de app met je eigen server.",
	h1: "Je takenlijst op Android, zonder account",
	lead: "Installeer de app, kies ‘Alleen op deze telefoon’ en begin met typen. Je taken blijven op je telefoon. Wil je later lijsten delen? Verbind de app dan met je eigen server.",
	image: "De taken van vandaag in de Android-app van Pairlist in donkere modus",
	sections: [
		{
			title: "Werkt zonder account en zonder server",
			html: `<p>Taken, projecten, subtaken, herhalingen, agenda, filters, herinneringen, opmerkingen en bijlagen werken allemaal zonder server op je telefoon. Er zijn geen advertenties en er is geen betaalde versie.</p>
<p>Voor het delen van lijsten en het synchroniseren met andere apparaten is een server nodig. Je kunt de app {shared}later met een server verbinden{/}. Taken die je eerder hebt gemaakt, blijven op de telefoon.</p>`,
		},
		{
			title: "Herinneringen op basis van tijd of locatie",
			html: `<p>Geef je een taak een tijdstip, dan stelt Pairlist een herinnering in. Die gaat op tijd af, als een wekker, en in de melding kun je de taak direct voltooien, plannen of uitstellen.</p>
<p>Of kies een locatie: de app herinnert je eraan als je daar aankomt of vertrekt. Je telefoon controleert dat zelf. Je locatie wordt nooit naar de Pairlist-server gestuurd. Je hebt er Google Play-services voor nodig en moet de app altijd toegang geven tot je locatie. {places}Hoe deze herinneringen werken en waarom je ze soms niet krijgt (in het Engels){/}.</p>`,
		},
		{
			title: "Widgets en snel toevoegen",
			html: `<ul><li>De lijstwidget toont je volgende taken op het startscherm.</li><li>De kleine widget is een knop voor een nieuwe taak.</li><li>Deel een link of tekst uit een andere app met Pairlist en Pairlist maakt er een taak van.</li></ul>`,
		},
		{
			title: "Spreek je taken in",
			html: `<p>Houd de plusknop ingedrukt en zeg alles in één keer. Pairlist schrijft per taak één regel, met datum en prioriteit, en voegt niets toe voordat jij het hebt gecontroleerd. Daarvoor vul je één keer de API-sleutel van een spraakdienst in. De app heeft geen eigen spraakdienst.</p>`,
		},
		{
			id: "install",
			title: "Installeren in vijf stappen",
			html: `<ol><li>Download de APK met de knop hierboven.</li><li>Open het bestand. Android vraagt of je browser apps mag installeren: sta dat toe.</li><li>Open Pairlist en bekijk de introductie of sla die over.</li><li>Kies <b>Alleen op deze telefoon</b>. Heeft iemand bij jullie al een server, kies dan <b>Met mijn server</b> en vul het adres in.</li><li>Sta meldingen toe, zodat herinneringen aankomen.</li></ol>
<p>Pairlist staat niet in Google Play. De app zoekt één keer per dag op GitHub naar een nieuwe versie en installeert die als je dat wilt. {releases}Alle versies (in het Engels){/}.</p>`,
		},
		{
			title: "Niet in Google Play: kun je de APK vertrouwen?",
			html: `<p>Voorlopig staat Pairlist alleen op GitHub. Alle versies zijn met dezelfde sleutel ondertekend en Android weigert een update met een andere sleutel. Voor elke update controleert de app ook of het bestand ongewijzigd is aangekomen.</p>
<p>Je moet de ontwikkelaar wel vertrouwen, zoals bij elke app. De {repository}broncode{/} is openbaar, dus je kunt die lezen of de APK zelf bouwen.</p>`,
		},
		{
			title: "Back-up en een nieuwe telefoon",
			html: `<p>Staat de Android-back-up aan, dan verhuizen je taken mee naar een nieuwe telefoon, tot 25 MiB. Je kunt ook alles met bijlagen in een bestand opslaan via <b>Lijsten → Instellingen → Gegevens exporteren</b> en dat op een andere telefoon importeren.</p>
<p>Verwijder de app niet voordat je een back-up hebt: taken die alleen op de telefoon staan, ben je dan kwijt.</p>`,
		},
	],
	end: { title: "Je lijst, op je telefoon.", body: "Gratis, open source en zonder account. De demo toont de webversie, die net zo werkt." },
};

export default { en, de, fr, es, it, nl };
