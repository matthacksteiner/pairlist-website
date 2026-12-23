// {hosting} and {android} in the texts become links to those pages.
const en = {
	title: "Shared to-do list app for couples and families | Pairlist",
	description:
		"Share groceries, chores and plans, assign tasks and keep a private inbox. Free for any number of people. One person sets it up, everyone else signs in.",
	h1: "A shared to-do list for couples, families and flatmates",
	lead: "Who buys the milk? Who calls the plumber? Who booked the train? Share a list and everyone sees at once what is done. Your own inbox stays private.",
	note: "Sharing needs a server that one of you sets up, on Cloudflare without a terminal or at home. Everyone else gets a code and signs in.",
	image: "A shared grocery list with two members in Pairlist on a phone",
	sections: [
		{
			title: "What you share and what stays private",
			html: `<p>Everyone has a private inbox. Tasks that involve more than one person go into a project, and you decide for each project who joins: groceries with everyone, the birthday surprise with everyone but one.</p>
<p>Members can add, edit, complete and move tasks, comment and attach files. Only the person who created a project can rename it, delete it or change its members.</p>`,
		},
		{
			title: "Three lists that work from day one",
			html: `<h3>Groceries</h3><p>Add things when you notice them, by typing or by voice. In the shop you tick them off, even without a signal. The list catches up when you are back online.</p>
<h3>Chores</h3><p>Repeat a task every week, every three days or on the last Friday of the month. Tick it off and the next date is set. Pairlist does not automatically rotate chores between people; you assign them.</p>
<h3>A trip</h3><p>One of you books the train, the other the campsite. Attach the tickets to the task and discuss the rest in the comments.</p>`,
		},
		{
			title: "Who does what",
			html: `<p>Assign a task to one person, or leave it open and whoever gets there first does it. Pairlist tells you when someone assigns you a task or finishes one of yours, so nobody has to ask. The activity log shows who did what and when.</p>`,
		},
		{
			title: "iPhone and Android in one household",
			html: `<p>Pairlist runs in every current browser. On an iPhone, open it in Safari and add it to the Home Screen; it then opens like an app and can send reminders. There is no app in the App Store.</p>
<p>For Android, there is {android}a dedicated app{/} with widgets, voice input and reminders when you arrive at a place. These location reminders do not work on an iPhone.</p>`,
		},
		{
			title: "What you need to share a list",
			html: `<p>Pairlist is not a service you sign up for. Your lists live on your own server, so one person sets it up once:</p>
<ul><li><b>On Cloudflare:</b> with two free accounts, in the browser, without a terminal.</li><li><b>On your own server:</b> with Docker, for people who already run one.</li></ul>
<p>Then send each person a code. Once they have chosen a username and password, share a project with them. {hosting}See both ways step by step{/}.</p>`,
		},
		{
			title: "Common questions",
			html: `<h3>Does it cost anything?</h3><p>No. There is no paid plan and no limit on people, projects or tasks. On Cloudflare the free plan with its daily limits is usually enough for a household. If you run your own server, you only pay for hosting.</p>
<h3>Does everyone need an account?</h3><p>Yes, a username and password on your server. If you use Cloudflare, only the person setting it up needs Cloudflare and GitHub accounts.</p>
<h3>Can I try it first?</h3><p>Yes. The demo opens an example household in your browser, without an account.</p>
<h3>Who can see our lists?</h3><p>The members of a project see its tasks. Whoever runs the server can technically access everything stored on it, so that should be someone you trust.</p>
<h3>Does it work if one of us has an iPhone?</h3><p>Yes, in Safari and with reminders. An iPhone app may follow one day, but nothing is promised yet.</p>
<h3>Does the list work without internet?</h3><p>Yes. Open Pairlist once while you are online. After that you can add, edit and tick off tasks without a connection. In the browser, changes sync the next time Pairlist is open and online.</p>
<h3>What if someone forgets their password?</h3><p>Everyone can create a recovery code in the account menu beforehand. It is valid for a year. Without one, whoever runs the server can issue a new code. Nothing is sent by email.</p>`,
		},
	],
	end: { title: "See it before you set it up.", body: "Open Alex and Sam’s example household, tick something off and add your own tasks. It all stays in your browser." },
};

const de: typeof en = {
	title: "Gemeinsame To-do-Liste für Paare und Familien | Pairlist",
	description:
		"Einkauf, Haushalt und Pläne teilen, Aufgaben zuweisen, privaten Eingang behalten. Kostenlos und ohne Personenlimit. Eine Person richtet es ein.",
	h1: "Die gemeinsame To-do-Liste für Paare, Familien und WGs",
	lead: "Wer kauft Milch, wer ruft den Installateur an, wer hat den Zug gebucht? Teilt eine Liste, und alle sehen sofort, was erledigt ist. Dein eigener Eingang bleibt privat.",
	note: "Zum Teilen braucht ihr einen Server, den eine Person einrichtet: bei Cloudflare ohne Terminal oder zu Hause. Alle anderen bekommen einen Code und melden sich an.",
	image: "Eine gemeinsame Einkaufsliste mit zwei Mitgliedern in Pairlist auf dem Handy",
	sections: [
		{
			title: "Was ihr teilt und was privat bleibt",
			html: `<p>Jede Person hat einen privaten Eingang. Was mehrere betrifft, kommt in ein Projekt, und du bestimmst pro Projekt, wer dabei ist. Beim Einkauf sind das alle, bei der Geburtstagsüberraschung alle außer einer Person.</p>
<p>Mitglieder können Aufgaben anlegen, bearbeiten, erledigen und verschieben, kommentieren und Dateien anhängen. Umbenennen, löschen und Mitglieder ändern kann nur, wer das Projekt angelegt hat.</p>`,
		},
		{
			title: "Drei Listen für den Anfang",
			html: `<h3>Einkauf</h3><p>Trag ein, was fehlt, sobald es dir auffällt, getippt oder gesprochen. Im Laden hakst du sie ab, auch ohne Empfang. Sobald du wieder Netz hast, stimmt die Liste bei allen.</p>
<h3>Haushalt</h3><p>Eine Aufgabe kann sich jede Woche, alle drei Tage oder am letzten Freitag im Monat wiederholen. Hakst du sie ab, steht schon der nächste Termin. Einen Putzplan, der von selbst wechselt, gibt es nicht. Wer dran ist, legt ihr selbst fest.</p>
<h3>Urlaub</h3><p>Eine Person bucht den Zug, die andere den Campingplatz. Die Tickets hängt ihr an die Aufgabe, den Rest klärt ihr in den Kommentaren.</p>`,
		},
		{
			title: "Wer macht was",
			html: `<p>Weise eine Aufgabe einer Person zu oder lass sie offen, dann macht sie, wer zuerst dazu kommt. Pairlist meldet sich, wenn dir jemand eine Aufgabe zuweist oder eine von deinen erledigt. Du musst also nicht nachfragen, und im Verlauf steht, wer wann was gemacht hat.</p>`,
		},
		{
			title: "iPhone und Android im selben Haushalt",
			html: `<p>Pairlist läuft in jedem aktuellen Browser. Auf dem iPhone öffnest du es in Safari und legst es auf den Home-Bildschirm. Dann startet es wie eine App und kann dich erinnern. Im App Store gibt es Pairlist nicht.</p>
<p>Für Android gibt es {android}eine eigene App{/} mit Widgets, Spracheingabe und Erinnerungen, wenn du an einem Ort ankommst. Solche Standort-Erinnerungen funktionieren auf dem iPhone nicht.</p>`,
		},
		{
			title: "Was ihr zum Teilen braucht",
			html: `<p>Pairlist ist kein Dienst, bei dem man sich registriert. Eure Listen liegen auf eurem eigenen Server, und den richtet eine Person einmal ein:</p>
<ul><li><b>Bei Cloudflare:</b> mit zwei kostenlosen Konten, im Browser, ohne Terminal.</li><li><b>Auf dem eigenen Server:</b> mit Docker, wenn du ohnehin schon einen betreibst.</li></ul>
<p>Danach schickst du jeder Person einen Code, sie wählt Namen und Passwort, und du teilst ein Projekt mit ihr. {hosting}Beide Wege Schritt für Schritt{/}.</p>`,
		},
		{
			title: "Häufige Fragen",
			html: `<h3>Kostet das etwas?</h3><p>Nein. Es gibt keinen Bezahltarif und kein Limit für Personen, Projekte oder Aufgaben. Bei Cloudflare reicht für einen Haushalt meist der Gratis-Tarif mit seinen Tageslimits. Beim eigenen Server zahlst du nur dein Hosting.</p>
<h3>Braucht jeder ein eigenes Konto?</h3><p>Ja, einen Benutzernamen und ein Passwort auf eurem Server. Läuft Pairlist bei Cloudflare, braucht nur die Person, die es einrichtet, auch Konten bei Cloudflare und GitHub.</p>
<h3>Kann ich es vorher ausprobieren?</h3><p>Ja. Die Demo öffnet einen Beispielhaushalt in deinem Browser, ohne Konto.</p>
<h3>Wer kann unsere Listen sehen?</h3><p>Die Mitglieder eines Projekts sehen dessen Aufgaben. Wer den Server betreibt, kommt technisch an alles, was darauf gespeichert ist. Das sollte also jemand sein, dem ihr vertraut.</p>
<h3>Geht das auch, wenn jemand ein iPhone hat?</h3><p>Ja, über Safari und mit Erinnerungen. Eine eigene iPhone-App kommt vielleicht später, versprochen ist sie noch nicht.</p>
<h3>Funktioniert die Liste ohne Internet?</h3><p>Ja. Öffne Pairlist einmal, solange du online bist. Danach kannst du auch ohne Netz Aufgaben eintragen, ändern und abhaken. Im Browser werden die Änderungen abgeglichen, sobald Pairlist wieder offen und online ist.</p>
<h3>Was, wenn jemand sein Passwort vergisst?</h3><p>Im Kontomenü kann sich jeder vorab einen Wiederherstellungscode erstellen, der ein Jahr lang gilt. Fehlt der Code, stellt die Person, die den Server betreibt, einen neuen aus. Per E-Mail kommt nichts.</p>`,
		},
	],
	end: { title: "Erst ansehen, dann einrichten.", body: "Öffne den Beispielhaushalt von Alex und Sam, hak etwas ab und trag eigene Aufgaben ein. Alles bleibt in deinem Browser." },
};

const fr: typeof en = {
	title: "To-do list partagée pour couples et familles | Pairlist",
	description:
		"Partagez courses, ménage et projets, assignez les tâches, gardez une liste privée. Gratuit, sans limite de personnes. Une seule personne installe Pairlist.",
	h1: "Une to-do list partagée pour le couple, la famille ou la coloc",
	lead: "Qui achète le lait, qui appelle le plombier, qui a réservé le train ? Partagez une liste et chacun voit tout de suite ce qui est fait. Votre boîte de réception reste privée.",
	note: "Pour partager, l’un de vous installe un serveur, sur Cloudflare sans terminal ou à la maison. Les autres reçoivent un code et se connectent.",
	image: "Une liste de courses partagée entre deux personnes dans Pairlist sur un téléphone",
	sections: [
		{
			title: "Ce que vous partagez, ce qui reste privé",
			html: `<p>Chacun a une boîte de réception privée. Ce qui concerne plusieurs personnes va dans un projet, et vous choisissez pour chaque projet qui y participe : les courses avec tout le monde, la surprise d’anniversaire avec tout le monde sauf une personne.</p>
<p>Les membres peuvent ajouter, modifier, terminer et déplacer des tâches, commenter et joindre des fichiers. Seule la personne qui a créé le projet peut le renommer, le supprimer ou changer ses membres.</p>`,
		},
		{
			title: "Trois listes pour commencer",
			html: `<h3>Les courses</h3><p>Notez ce qui manque dès que vous y pensez, au clavier ou à la voix. Au magasin, cochez les articles, même sans réseau. La liste se met à jour dès que vous êtes de nouveau en ligne.</p>
<h3>Le ménage</h3><p>Répétez une tâche chaque semaine, tous les trois jours ou le dernier vendredi du mois. Dès que vous cochez la tâche, Pairlist fixe la prochaine échéance. Pairlist ne répartit pas automatiquement les corvées à tour de rôle : c’est vous qui les assignez.</p>
<h3>Un voyage</h3><p>L’un réserve le train, l’autre le camping. Joignez les billets à la tâche et réglez le reste dans les commentaires.</p>`,
		},
		{
			title: "Qui fait quoi",
			html: `<p>Assignez une tâche à quelqu’un ou laissez-la non assignée : la première personne disponible s’en charge. Pairlist vous prévient quand on vous assigne une tâche ou quand quelqu’un termine l’une des vôtres. L’activité montre qui a fait quoi et quand.</p>`,
		},
		{
			title: "iPhone et Android sous le même toit",
			html: `<p>Pairlist fonctionne dans tous les navigateurs récents. Sur iPhone, ouvrez-le dans Safari et ajoutez-le à l’écran d’accueil : il se lance comme une application et peut envoyer des rappels. Il n’est pas dans l’App Store.</p>
<p>Sur Android, il existe {android}une application dédiée{/} avec widgets, saisie vocale et rappels à l’arrivée dans un lieu. Ces rappels selon le lieu ne fonctionnent pas sur iPhone.</p>`,
		},
		{
			title: "Ce qu’il faut pour partager une liste",
			html: `<p>Pairlist n’est pas un service auquel on s’inscrit. Vos listes sont sur votre propre serveur, qu’une personne installe une seule fois :</p>
<ul><li><b>Sur Cloudflare :</b> avec deux comptes gratuits, dans le navigateur, sans terminal.</li><li><b>Sur votre serveur :</b> avec Docker, si vous en avez déjà un.</li></ul>
<p>Ensuite, vous envoyez un code à chaque personne. Elle choisit un nom d’utilisateur et un mot de passe, puis vous partagez un projet avec elle. {hosting}Voir les deux méthodes pas à pas (en anglais){/}.</p>`,
		},
		{
			title: "Questions fréquentes",
			html: `<h3>Est-ce payant ?</h3><p>Non. Il n’y a pas d’offre payante ni de limite de personnes, de projets ou de tâches. Sur Cloudflare, l’offre gratuite suffit en général pour un foyer, malgré ses limites quotidiennes. Si vous avez votre propre serveur, vous ne payez que l’hébergement.</p>
<h3>Chacun a-t-il besoin d’un compte ?</h3><p>Oui, un nom d’utilisateur et un mot de passe sur votre serveur. Si vous choisissez Cloudflare, seule la personne qui configure le serveur a besoin de comptes Cloudflare et GitHub.</p>
<h3>Peut-on l’essayer avant ?</h3><p>Oui. La démo affiche les listes d’un foyer fictif dans votre navigateur, sans compte.</p>
<h3>Qui peut voir nos listes ?</h3><p>Les membres d’un projet voient ses tâches. La personne qui gère le serveur a techniquement accès à tout ce qui s’y trouve : choisissez quelqu’un de confiance.</p>
<h3>Est-ce possible si l’un de nous a un iPhone ?</h3><p>Oui, dans Safari et avec des rappels. Une application iPhone verra peut-être le jour plus tard, mais rien n’est promis pour l’instant.</p>
<h3>La liste fonctionne-t-elle sans Internet ?</h3><p>Oui. Ouvrez Pairlist une fois en étant connecté. Ensuite, vous pouvez ajouter, modifier et cocher des tâches hors ligne. Dans le navigateur, les changements sont synchronisés dès que Pairlist est de nouveau ouvert et en ligne.</p>
<h3>Et si quelqu’un oublie son mot de passe ?</h3><p>Chacun peut créer à l’avance un code de récupération dans le menu du compte. Il est valable un an. Sans ce code, la personne qui gère le serveur peut en créer un nouveau. Rien n’est envoyé par e-mail.</p>`,
		},
	],
	end: { title: "Essayez avant d’installer.", body: "Ouvrez les listes d’Alex et de Sam dans la démo, cochez une tâche, ajoutez les vôtres. Tout reste dans votre navigateur." },
};

const es: typeof en = {
	title: "App para organizar las tareas del hogar | Pairlist",
	description:
		"Comparte la compra, la limpieza y los planes, asigna tareas y conserva tu lista privada. Gratis y sin límite de personas. Solo una persona lo instala.",
	h1: "Una lista compartida para las tareas del hogar",
	lead: "¿Quién compra la leche, quién llama al fontanero, quién ha reservado el tren? Con una lista compartida se ve al momento qué está hecho. Tu bandeja de entrada sigue siendo privada.",
	note: "Para compartir hace falta que una persona configure un servidor en Cloudflare, sin usar la terminal, o en casa. Los demás reciben un código e inician sesión.",
	image: "Una lista de la compra compartida entre dos personas en Pairlist en un teléfono",
	sections: [
		{
			title: "Qué se comparte y qué queda en privado",
			html: `<p>Cada persona tiene una bandeja de entrada privada. Lo que afecta a más gente va a un proyecto, y en cada proyecto decides quién participa: la compra con todos, la sorpresa de cumpleaños con todos menos una persona.</p>
<p>Los miembros pueden añadir, editar, completar y mover tareas, comentar y adjuntar archivos. Solo quien creó el proyecto puede cambiarle el nombre, eliminarlo o cambiar sus miembros.</p>`,
		},
		{
			title: "Tres listas para empezar",
			html: `<h3>La compra</h3><p>Apunta lo que falta en cuanto te des cuenta, por escrito o por voz. En la tienda lo vas marcando, incluso sin cobertura. La lista se pone al día cuando vuelves a tener conexión.</p>
<h3>La limpieza</h3><p>Repite una tarea cada semana, cada tres días o el último viernes del mes. Al completarla, se fija la siguiente fecha. Pairlist no alterna automáticamente quién se encarga de cada tarea: tú decides a quién asignarla.</p>
<h3>Un viaje</h3><p>Una persona reserva el tren y otra el camping. Adjunta los billetes a la tarea y resuelve el resto en los comentarios.</p>`,
		},
		{
			title: "Quién hace qué",
			html: `<p>Asigna una tarea a una persona o déjala abierta para quien pueda hacerla antes. Pairlist te avisa cuando alguien te asigna una tarea o completa una de las tuyas. En la actividad se ve quién hizo qué y cuándo.</p>`,
		},
		{
			title: "iPhone y Android en la misma casa",
			html: `<p>Pairlist funciona en cualquier navegador actual. En un iPhone, ábrelo en Safari y añádelo a la pantalla de inicio: se abre como una app y puede enviar recordatorios. No está en la App Store.</p>
<p>Para Android hay {android}una app propia{/} con widgets, entrada por voz y recordatorios al llegar a un lugar. Esos recordatorios por lugar no funcionan en el iPhone.</p>`,
		},
		{
			title: "Qué hace falta para compartir",
			html: `<p>Pairlist no es un servicio en el que te registres. Las listas están en un servidor propio, que una persona configura una sola vez:</p>
<ul><li><b>En Cloudflare:</b> con dos cuentas gratuitas, desde el navegador y sin terminal.</li><li><b>En tu servidor:</b> con Docker, si ya tienes uno.</li></ul>
<p>Después envías un código a cada persona, cada una elige su nombre y su contraseña, y compartes un proyecto. {hosting}Las dos formas paso a paso (en inglés){/}.</p>`,
		},
		{
			title: "Preguntas frecuentes",
			html: `<h3>¿Cuesta algo?</h3><p>No. No hay plan de pago ni límite de personas, proyectos o tareas. En Cloudflare suele bastar el plan gratuito, con sus límites diarios. Si usas tu propio servidor, solo pagas el alojamiento.</p>
<h3>¿Cada persona necesita una cuenta?</h3><p>Sí, un nombre de usuario y una contraseña en tu servidor. Si eliges Cloudflare, solo quien lo configura necesita cuentas en Cloudflare y GitHub.</p>
<h3>¿Se puede probar antes?</h3><p>Sí. La demo muestra las listas de una familia de ejemplo en tu navegador, sin cuenta.</p>
<h3>¿Quién puede ver nuestras listas?</h3><p>Los miembros de un proyecto ven sus tareas. Quien gestiona el servidor puede acceder técnicamente a todo lo que contiene, así que conviene que sea alguien de confianza.</p>
<h3>¿Funciona si uno de nosotros tiene un iPhone?</h3><p>Sí, en Safari y con recordatorios. Puede que más adelante haya una app para iPhone, pero todavía no hay nada prometido.</p>
<h3>¿Funciona la lista sin internet?</h3><p>Sí. Abre Pairlist una vez con conexión. Después puedes añadir, editar y completar tareas sin conexión. En el navegador, los cambios se sincronizan cuando Pairlist vuelve a estar abierto y en línea.</p>
<h3>¿Y si alguien olvida su contraseña?</h3><p>Cada persona puede crear antes un código de recuperación en el menú de su cuenta. Es válido durante un año. Si no lo tiene, quien gestiona el servidor puede generar uno nuevo. No se envía nada por correo electrónico.</p>`,
		},
	],
	end: { title: "Pruébala antes de instalarla.", body: "Abre las listas de ejemplo de Alex y Sam, marca una tarea como completada y añade las tuyas. Todo se queda en tu navegador." },
};

const it: typeof en = {
	title: "To-do list condivisa per coppie e famiglie | Pairlist",
	description:
		"Condividi spesa, pulizie e progetti, assegna le attività e tieni una lista privata. Gratis, senza limiti di persone. Una sola persona configura il server.",
	h1: "Una to-do list condivisa per coppie, famiglie e coinquilini",
	lead: "Chi compra il latte, chi chiama l’idraulico, chi ha prenotato il treno? Con una lista condivisa tutti vedono subito che cosa è già stato fatto. La tua posta in arrivo resta privata.",
	note: "Per condividere serve un server. Basta che una persona lo configuri su Cloudflare, senza terminale, o a casa. Gli altri ricevono un codice e accedono.",
	image: "Una lista della spesa condivisa tra due persone in Pairlist sul telefono",
	sections: [
		{
			title: "Che cosa condividi e che cosa resta privato",
			html: `<p>Ogni persona ha una posta in arrivo privata. Quello che riguarda più persone va in un progetto, e per ogni progetto decidi chi partecipa: la spesa con tutti, la sorpresa di compleanno con tutti tranne una persona.</p>
<p>I membri possono aggiungere, modificare, completare e spostare le attività, commentare e allegare file. Solo chi ha creato il progetto può rinominarlo, eliminarlo o cambiarne i membri.</p>`,
		},
		{
			title: "Tre liste per cominciare",
			html: `<h3>La spesa</h3><p>Segna quello che manca appena te ne accorgi, scrivendo o a voce. Al negozio lo spunti, anche senza campo. La lista si aggiorna appena torni online.</p>
<h3>Le pulizie</h3><p>Ripeti un’attività ogni settimana, ogni tre giorni o l’ultimo venerdì del mese. Quando la completi, la data successiva è già impostata. Pairlist non alterna automaticamente i turni: le attività si assegnano a mano.</p>
<h3>Un viaggio</h3><p>Uno prenota il treno, l’altro il campeggio. Allega i biglietti all’attività e discuti il resto nei commenti.</p>`,
		},
		{
			title: "Chi fa che cosa",
			html: `<p>Assegna un’attività a una persona o lasciala aperta a chi può farla per primo. Pairlist ti avvisa quando qualcuno ti assegna un’attività o ne completa una tua. Nella cronologia vedi chi ha fatto cosa e quando.</p>`,
		},
		{
			title: "iPhone e Android nella stessa casa",
			html: `<p>Pairlist funziona in tutti i browser recenti. Su iPhone apri Pairlist in Safari e aggiungila alla schermata Home: si apre come un’app e può inviare promemoria. Non è nell’App Store.</p>
<p>Per Android c’è {android}un’app vera e propria{/} con widget, input vocale e promemoria quando arrivi in un luogo. I promemoria legati a un luogo non funzionano su iPhone.</p>`,
		},
		{
			title: "Che cosa serve per condividere",
			html: `<p>Pairlist non è un servizio a cui iscriversi. Le liste stanno sul tuo server, che una persona configura una volta sola:</p>
<ul><li><b>Su Cloudflare:</b> con due account gratuiti, nel browser, senza terminale.</li><li><b>Sul tuo server:</b> con Docker, se ne hai già uno.</li></ul>
<p>Poi invii un codice a ogni persona. Quando ciascuna ha scelto un nome utente e una password, puoi condividere un progetto. {hosting}Le due procedure passo per passo (in inglese){/}.</p>`,
		},
		{
			title: "Domande frequenti",
			html: `<h3>Costa qualcosa?</h3><p>No. Non c’è un piano a pagamento né un limite di persone, progetti o attività. Su Cloudflare di solito basta il piano gratuito, con i suoi limiti giornalieri. Se usi un tuo server, paghi solo l’hosting.</p>
<h3>Serve un account per ognuno?</h3><p>Sì, un nome utente e una password sul tuo server. Se scegli Cloudflare, solo chi configura il server ha bisogno di un account su Cloudflare e uno su GitHub.</p>
<h3>Si può provare prima?</h3><p>Sì. La demo mostra nel browser le liste di esempio di Alex e Sam, senza account.</p>
<h3>Chi può vedere le nostre liste?</h3><p>I membri di un progetto ne vedono le attività. Chi gestisce il server può tecnicamente accedere a tutto quello che contiene: meglio che sia una persona di fiducia.</p>
<h3>Funziona se uno di noi ha un iPhone?</h3><p>Sì, in Safari e con i promemoria. Forse in futuro arriverà un’app per iPhone, ma per ora non c’è nulla di promesso.</p>
<h3>La lista funziona senza Internet?</h3><p>Sì. Apri Pairlist una volta mentre sei online. Poi puoi aggiungere, modificare e spuntare attività anche senza connessione. Nel browser le modifiche si sincronizzano quando Pairlist è di nuovo aperta e online.</p>
<h3>E se qualcuno dimentica la password?</h3><p>Ognuno può creare in anticipo un codice di recupero nel menu dell’account. Vale un anno. Se manca, chi gestisce il server può crearne uno nuovo. Non viene inviato nulla per e-mail.</p>`,
		},
	],
	end: { title: "Provala prima di installarla.", body: "Apri le liste di esempio di Alex e Sam, spunta qualcosa e aggiungi le tue attività. Tutto resta nel tuo browser." },
};

const nl: typeof en = {
	title: "Gedeelde to-do-lijst voor stellen en gezinnen | Pairlist",
	description:
		"Deel boodschappen, klusjes en plannen, wijs taken toe en houd je eigen inbox privé. Gratis, zonder gebruikerslimiet. Eén persoon stelt het in.",
	h1: "Een gedeelde to-do-lijst voor stellen, gezinnen en huisgenoten",
	lead: "Wie koopt melk, wie belt de loodgieter, wie heeft de trein geboekt? Deel een lijst en iedereen ziet meteen wat er gedaan is. Je eigen inbox blijft privé.",
	note: "Om te delen is een server nodig die één persoon instelt, bij Cloudflare zonder terminal of thuis. De rest krijgt een code en logt in.",
	image: "Een gedeelde boodschappenlijst van twee personen in Pairlist op een telefoon",
	sections: [
		{
			title: "Wat je deelt en wat privé blijft",
			html: `<p>Iedereen heeft een eigen inbox die niemand anders ziet. Wat meer mensen aangaat, zet je in een project. Per project kies je wie meedoet: de boodschappen met iedereen, de verjaardagsverrassing met iedereen op één na.</p>
<p>Leden kunnen taken toevoegen, bewerken, voltooien en verplaatsen, reageren en bestanden toevoegen. Alleen wie het project heeft gemaakt, kan het hernoemen, verwijderen of de leden wijzigen.</p>`,
		},
		{
			title: "Drie lijsten om mee te beginnen",
			html: `<h3>Boodschappen</h3><p>Typ je boodschappen of spreek ze in zodra je merkt dat iets op is. In de winkel vink je ze af, ook zonder bereik. Zodra je weer online bent, klopt de lijst voor iedereen.</p>
<h3>Klusjes</h3><p>Herhaal een taak elke week, om de drie dagen of op de laatste vrijdag van de maand. Vink je hem af, dan staat de volgende datum al klaar. Een schoonmaakrooster dat vanzelf rouleert is er niet: jullie wijzen de taken toe.</p>
<h3>Een vakantie</h3><p>De een boekt de trein, de ander de camping. Voeg de tickets toe aan de taak en bespreek de rest in de opmerkingen.</p>`,
		},
		{
			title: "Wie doet wat",
			html: `<p>Wijs een taak toe aan één persoon of laat hem open voor wie het eerst tijd heeft. Pairlist laat het weten als iemand jou een taak toewijst of er een van jou voltooit. Bij Activiteit zie je wie wat heeft gedaan en wanneer.</p>`,
		},
		{
			title: "iPhone en Android in één huishouden",
			html: `<p>Pairlist werkt in elke actuele browser. Op een iPhone open je het in Safari en zet je het op je beginscherm. Daarna opent het als een app en kan het herinneringen sturen. In de App Store staat het niet.</p>
<p>Voor Android is er {android}een eigen app{/} met widgets, spraakinvoer en herinneringen als je ergens aankomt. Die herinneringen op een locatie werken niet op een iPhone.</p>`,
		},
		{
			title: "Wat je nodig hebt om te delen",
			html: `<p>Pairlist is geen dienst waarvoor je je aanmeldt. Jullie lijsten staan op een eigen server, en die stelt één persoon één keer in:</p>
<ul><li><b>Bij Cloudflare:</b> met twee gratis accounts, in de browser, zonder terminal.</li><li><b>Op je eigen server:</b> met Docker, als je er al een hebt.</li></ul>
<p>Daarna stuur je iedereen een code, kiest iedereen een naam en wachtwoord en deel je een project. {hosting}Beide manieren stap voor stap (in het Engels){/}.</p>`,
		},
		{
			title: "Veelgestelde vragen",
			html: `<h3>Kost het iets?</h3><p>Nee. Er is geen betaald abonnement en geen limiet op personen, projecten of taken. Bij Cloudflare is het gratis abonnement met zijn daglimieten meestal genoeg voor een huishouden. Een eigen server kost wat je hosting kost.</p>
<h3>Heeft iedereen een account nodig?</h3><p>Ja, een gebruikersnaam en een wachtwoord op jullie server. Alleen wie de server bij Cloudflare instelt, heeft accounts bij Cloudflare en GitHub nodig.</p>
<h3>Kan ik het eerst proberen?</h3><p>Ja. De demo opent een voorbeeldhuishouden in je browser, zonder account.</p>
<h3>Wie kan onze lijsten zien?</h3><p>De leden van een project zien de taken daarin. Wie de server beheert, heeft technisch gezien toegang tot alles wat erop staat. Kies dus iemand die je vertrouwt.</p>
<h3>Werkt het ook als een van ons een iPhone heeft?</h3><p>Ja, in Safari en met herinneringen. Misschien komt er later een iPhone-app, maar beloofd is die nog niet.</p>
<h3>Werkt de lijst zonder internet?</h3><p>Ja. Open Pairlist één keer terwijl je online bent. Daarna kun je ook zonder verbinding taken toevoegen, wijzigen en afvinken. In de browser worden wijzigingen gesynchroniseerd zodra Pairlist weer open en online is.</p>
<h3>Wat als iemand zijn wachtwoord vergeet?</h3><p>Iedereen kan vooraf in het accountmenu een herstelcode maken. Die is een jaar geldig. Zonder code kan degene die de server beheert een nieuwe aanmaken. Er wordt niets per e-mail verstuurd.</p>`,
		},
	],
	end: { title: "Eerst kijken, dan instellen.", body: "Open het voorbeeldhuishouden van Alex en Sam, vink iets af en voeg je eigen taken toe. Alles blijft in je browser." },
};

export default { en, de, fr, es, it, nl };
