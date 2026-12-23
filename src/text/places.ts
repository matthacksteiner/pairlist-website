// {android}, {demo} in the texts become links.
const en = {
	title: "Location reminders on Android: how they work | Pairlist",
	description:
		"Why location reminders on Android can arrive late or not at all, which settings they need and how to choose a radius. Explained with an open-source app.",
	h1: "Location reminders on Android: how they work and why they fail",
	lead: "“Remind me to buy milk when I’m at the supermarket” sounds simple. Whether it rings depends on three permissions, the radius and how your phone saves battery. This is what we learned building it into Pairlist.",
	sections: [
		{
			title: "What your phone does",
			html: `<p>An app that watched your position all day would drain the battery. So it hands the job over: it gives Google Play services a list of circles, each with a centre and a radius, and is woken when you cross one. Android calls this geofencing.</p>
<p>Play services mostly uses Wi-Fi and mobile networks and only occasionally uses GPS. That saves power, and it is why a reminder can come a few minutes after you have arrived. Pairlist asks to be told within 30 seconds; Android decides when to check your location.</p>`,
		},
		{
			title: "The settings it needs",
			html: `<ol><li><b>Location: Allow all the time.</b> With “Only while using the app”, nothing happens while your phone is in your pocket. Android asks for this in a second step, often on a settings page of its own.</li><li><b>Use precise location.</b> An approximate position can be off by more than a kilometre, too much for a shop.</li><li><b>Location Accuracy</b> switched on in your phone’s location settings. Without it, Play services cannot monitor places.</li><li><b>Notifications</b> allowed for the app.</li></ol>`,
		},
		{
			title: "Which radius to choose",
			table: {
				head: ["Radius", "Good for"],
				rows: [
					["100 m", "A single building in the city, where there is plenty of Wi-Fi. May be missed if you pass quickly."],
					["250 m", "Most shops, home, the office. Pairlist starts with this."],
					["500 m", "Shopping centres, villages, places where you arrive by car."],
					["1,000 m", "Train stations and anything you want to hear about a little early."],
				],
			},
			html: `<p>If a reminder comes too late, choose the next larger radius. If it rings while you are only passing by, choose a smaller one or use “Leaving” instead of “Arriving”.</p>`,
		},
		{
			title: "Why a reminder does not arrive",
			html: `<ul><li><b>You are already there.</b> Creating the task while you are at the supermarket does not count as arriving. The reminder rings the next time you arrive.</li><li><b>The app was force-stopped.</b> Android then stops monitoring its places. Open the app once and it resumes.</li><li><b>The phone was restarted.</b> The places have to be registered again, which Pairlist does automatically.</li><li><b>Manufacturer’s battery-saving settings.</b> Some phones put rarely used apps to sleep. Exclude the app from battery optimisation in the settings.</li><li><b>No Google Play services.</b> On phones without them, location reminders do not work in Pairlist. Time-based reminders still work.</li><li><b>Too many places.</b> Android allows 100 circles per app. Pairlist watches the 100 newest.</li></ul>`,
		},
		{
			title: "What happens to your location",
			html: `<p>That depends on the app, so check it before you allow access all the time. Pairlist checks on your phone whether you are at the place. Your location is neither sent to the Pairlist server nor saved.</p>
<p>What is saved is the place you chose, together with the task: name, coordinates and radius. In a shared project the other members can see it. And when you search for an address, Android looks it up with its own service, usually Google’s.</p>`,
		},
		{
			title: "Set one up in Pairlist",
			html: `<ol><li>Open a task in the {android}Android app{/}, tap <b>Reminder</b> and then <b>At a place</b>.</li><li>Search for an address or use your current position.</li><li>Choose <b>Arriving</b> or <b>Leaving</b> and set the radius.</li><li>When Android asks, allow location access <b>all the time</b>.</li></ol><p>Test it with a place you will pass today, before you rely on it for something important.</p>`,
		},
	],
	end: { title: "Remind me at the shop.", body: "Pairlist for Android is free, open source and works without an account. Location reminders are included." },
};

const de: typeof en = {
	title: "Standort-Erinnerungen auf Android: so klappt’s | Pairlist",
	description:
		"Warum eine Erinnerung am Ort zu spät oder gar nicht kommt, welche Android-Einstellungen sie braucht und welcher Radius passt.",
	h1: "Standort-Erinnerungen auf Android: wie sie funktionieren und woran sie scheitern",
	lead: "„Erinner mich im Supermarkt an die Milch“ klingt einfach. Ob es klingelt, hängt von drei Berechtigungen und dem Radius ab, und davon, wie dein Handy Strom spart. Das hat sich beim Einbau in Pairlist gezeigt.",
	sections: [
		{
			title: "Was dein Handy macht",
			html: `<p>Eine App, die den ganzen Tag deine Position verfolgt, würde den Akku leeren. Sie gibt die Arbeit deshalb ab: Sie übergibt den Google-Play-Diensten eine Liste von Kreisen, jeder mit Mittelpunkt und Radius, und wird geweckt, wenn du einen davon betrittst oder verlässt. Bei Android heißt das Geofencing.</p>
<p>Die Play-Dienste nutzen dafür vor allem WLAN und Mobilfunk und nur ab und zu GPS. Das spart Strom, und deshalb kommt eine Erinnerung manchmal erst ein paar Minuten nach der Ankunft. Pairlist bittet um eine Meldung innerhalb von 30 Sekunden. Wann Android wirklich nachsieht, entscheidet es selbst.</p>`,
		},
		{
			title: "Diese Einstellungen sind nötig",
			html: `<ol><li><b>Standort: Immer zulassen.</b> Mit „Nur während der Nutzung der App“ passiert nichts, solange das Handy in der Tasche steckt. Android fragt das in einem zweiten Schritt ab, oft auf einer eigenen Einstellungsseite.</li><li><b>Genauen Standort verwenden.</b> Ein ungefährer Standort kann mehr als einen Kilometer danebenliegen, zu viel für einen Laden.</li><li><b>Standortgenauigkeit</b> in den Standort-Einstellungen des Handys einschalten. Ohne sie überwachen die Play-Dienste keine Orte.</li><li><b>Benachrichtigungen</b> für die App erlauben.</li></ol>`,
		},
		{
			title: "Welcher Radius passt",
			table: {
				head: ["Radius", "Passt für"],
				rows: [
					["100 m", "Ein einzelnes Gebäude in der Stadt mit viel WLAN rundherum. Wer schnell vorbeikommt, wird eventuell nicht erkannt."],
					["250 m", "Die meisten Läden, Zuhause, das Büro. Damit startet Pairlist."],
					["500 m", "Einkaufszentren, Dörfer, Orte, an die du mit dem Auto fährst."],
					["1.000 m", "Bahnhöfe und alles, woran du etwas früher erinnert werden willst."],
				],
			},
			html: `<p>Kommt eine Erinnerung zu spät, nimm den nächstgrößeren Kreis. Klingelt es, obwohl du nur vorbeifährst, nimm einen kleineren oder lass dich beim Verlassen erinnern statt bei der Ankunft.</p>`,
		},
		{
			title: "Warum eine Erinnerung nicht kommt",
			html: `<ul><li><b>Du bist schon dort.</b> Legst du die Aufgabe im Supermarkt an, zählt das nicht als Ankunft. Sie meldet sich beim nächsten Besuch.</li><li><b>Die App wurde zwangsweise beendet.</b> Android vergisst dann ihre Orte. Öffne die App einmal, und sie sind wieder da.</li><li><b>Das Handy wurde neu gestartet.</b> Die Orte müssen dann neu angemeldet werden. Pairlist macht das nach dem Start von selbst.</li><li><b>Das Handy spart Strom.</b> Manche Hersteller legen Apps schlafen, die du selten öffnest. Nimm die App in den Einstellungen von der Akku-Optimierung aus.</li><li><b>Keine Google-Play-Dienste.</b> Ohne sie funktionieren Erinnerungen an Orten in Pairlist nicht, Erinnerungen nach Uhrzeit schon.</li><li><b>Zu viele Orte.</b> Android erlaubt 100 Kreise pro App. Pairlist überwacht die 100 neuesten.</li></ul>`,
		},
		{
			title: "Was mit deinem Standort passiert",
			html: `<p>Das hängt von der App ab. Sieh also nach, bevor du den Zugriff dauerhaft erlaubst. Bei Pairlist prüft dein Handy selbst, ob du am gewählten Ort bist. Deine Position geht nicht an den Pairlist-Server und wird nicht gespeichert.</p>
<p>Gespeichert wird der Ort, den du gewählt hast, zusammen mit der Aufgabe: Name, Koordinaten und Radius. In einem geteilten Projekt sehen ihn die anderen Mitglieder. Suchst du nach einer Adresse, schlägt Android sie bei einem eigenen Dienst nach, meist bei Google.</p>`,
		},
		{
			title: "In Pairlist einrichten",
			html: `<ol><li>Öffne eine Aufgabe in der {android}Android-App{/}, tipp auf <b>Erinnerung</b> und dann auf <b>An einem Ort</b>.</li><li>Such eine Adresse oder nimm deinen aktuellen Standort.</li><li>Wähle Ankunft oder Verlassen und den Radius.</li><li>Erlaube den Standort, wenn Android fragt, und zwar <b>immer</b>.</li></ol><p>Teste es mit einem Ort, an dem du heute vorbeikommst, bevor du dich bei etwas Wichtigem darauf verlässt.</p>`,
		},
	],
	end: { title: "Erinner mich im Laden.", body: "Pairlist für Android ist kostenlos, Open Source und läuft ohne Konto. Erinnerungen an Orten sind dabei." },
};

const fr: typeof en = {
	title: "Rappels selon le lieu sur Android : explications | Pairlist",
	description:
		"Pourquoi les rappels selon le lieu sur Android peuvent tarder ou ne pas arriver, les réglages à vérifier et le rayon à choisir. Avec une appli open source.",
	h1: "Rappels selon le lieu sur Android : fonctionnement et causes d’échec",
	lead: "« Rappelle-moi d’acheter du lait quand je suis au supermarché » : cela paraît simple. Le déclenchement du rappel dépend de trois autorisations, du rayon et de la façon dont votre téléphone économise la batterie. Voici ce que nous avons appris en l’intégrant à Pairlist.",
	sections: [
		{
			title: "Ce que fait votre téléphone",
			html: `<p>Une application qui surveillerait votre position toute la journée viderait la batterie. Elle délègue donc le travail : elle donne aux services Google Play une liste de cercles, chacun avec un centre et un rayon, et elle est réveillée quand vous en franchissez un. Android appelle cela le géorepérage (geofencing).</p>
<p>Les services Play utilisent surtout le Wi-Fi et les réseaux mobiles, et le GPS seulement de temps en temps. Cela économise de l’énergie, et c’est pourquoi un rappel peut arriver quelques minutes après votre arrivée. Pairlist demande à être averti sous 30 secondes ; Android décide quand vérifier votre position.</p>`,
		},
		{
			title: "Les réglages nécessaires",
			html: `<ol><li><b>Position : Toujours autoriser.</b> Avec « Autoriser seulement si l’appli est en cours d’utilisation », rien ne se passe tant que le téléphone est dans votre poche. Android demande cette autorisation dans un deuxième temps, souvent sur une page de réglages à part.</li><li><b>Utiliser la position exacte.</b> Une position approximative peut présenter une erreur de plus d’un kilomètre, ce qui est trop pour un magasin.</li><li><b>Précision de la localisation</b> activée dans les réglages de localisation du téléphone. Sans elle, les services Play ne peuvent pas surveiller de lieux.</li><li><b>Notifications</b> autorisées pour l’application.</li></ol>`,
		},
		{
			title: "Quel rayon choisir",
			table: {
				head: ["Rayon", "Convient pour"],
				rows: [
					["100 m", "Un seul bâtiment en ville, là où le Wi-Fi ne manque pas. Le rappel risque de ne pas se déclencher si vous passez rapidement."],
					["250 m", "La plupart des magasins, le domicile, le bureau. C’est la valeur de départ de Pairlist."],
					["500 m", "Les centres commerciaux, les villages, les lieux où vous arrivez en voiture."],
					["1 000 m", "Les gares et tout ce dont vous voulez être averti un peu en avance."],
				],
			},
			html: `<p>Si un rappel arrive trop tard, choisissez le rayon supérieur. S’il sonne alors que vous ne faites que passer, choisissez un rayon plus petit ou « Au départ » au lieu de « À l’arrivée ».</p>`,
		},
		{
			title: "Pourquoi un rappel n’arrive pas",
			html: `<ul><li><b>Vous y êtes déjà.</b> Créer la tâche alors que vous êtes au supermarché ne compte pas comme une arrivée. Le rappel sonnera à votre prochaine arrivée.</li><li><b>L’arrêt de l’application a été forcé.</b> Android cesse alors de surveiller ses lieux. Ouvrez l’application une fois et la surveillance reprend.</li><li><b>Le téléphone a redémarré.</b> Les lieux doivent être enregistrés de nouveau, ce que Pairlist fait automatiquement.</li><li><b>Les réglages d’économie de batterie du fabricant.</b> Certains téléphones mettent en veille les applications peu utilisées. Excluez l’application de l’optimisation de la batterie dans les réglages.</li><li><b>Pas de services Google Play.</b> Sur les téléphones qui ne les ont pas, les rappels selon le lieu ne fonctionnent pas dans Pairlist. Les rappels à heure fixe fonctionnent toujours.</li><li><b>Trop de lieux.</b> Android autorise 100 cercles par application. Pairlist surveille les 100 plus récents.</li></ul>`,
		},
		{
			title: "Ce que devient votre position",
			html: `<p>Cela dépend de l’application : vérifiez-le avant d’autoriser l’accès en permanence. Pairlist vérifie sur votre téléphone si vous êtes à l’endroit voulu. Votre position n’est ni envoyée au serveur Pairlist ni enregistrée.</p>
<p>Ce qui est enregistré, c’est le lieu que vous avez choisi, avec la tâche : nom, coordonnées et rayon. Dans un projet partagé, les autres membres peuvent le voir. Et quand vous cherchez une adresse, Android la recherche avec son propre service, généralement celui de Google.</p>`,
		},
		{
			title: "En créer un dans Pairlist",
			html: `<ol><li>Ouvrez une tâche dans l’{android}application Android{/}, touchez <b>Rappel</b>, puis <b>À un lieu</b>.</li><li>Cherchez une adresse ou utilisez votre position actuelle.</li><li>Choisissez <b>À l’arrivée</b> ou <b>Au départ</b> et réglez le rayon.</li><li>Quand Android vous le demande, autorisez l’accès à la position <b>en permanence</b>.</li></ol><p>Testez avec un lieu où vous passerez aujourd’hui avant de compter dessus pour quelque chose d’important.</p>`,
		},
	],
	end: { title: "Un rappel devant le magasin.", body: "Pairlist pour Android est gratuit, open source et fonctionne sans compte. Les rappels selon le lieu sont inclus." },
};

const es: typeof en = {
	title: "Recordatorios por ubicación en Android | Pairlist",
	description:
		"Por qué los recordatorios por lugar en Android pueden llegar tarde o no llegar, qué ajustes necesitan y cómo elegir el radio. Con una app open source.",
	h1: "Recordatorios por lugar en Android: cómo funcionan y por qué fallan",
	lead: "«Recuérdame comprar leche cuando esté en el súper» parece sencillo. Que suene depende de tres permisos, del radio y de cómo ahorra batería tu teléfono. Esto es lo que aprendimos al incorporarlo a Pairlist.",
	sections: [
		{
			title: "Qué hace tu teléfono",
			html: `<p>Una app que vigilara tu posición todo el día agotaría la batería. Por eso delega el trabajo: entrega a los servicios de Google Play una lista de círculos, cada uno con un centro y un radio, y la despiertan cuando cruzas uno. Android lo llama geofencing o geovallado.</p>
<p>Los servicios de Play usan sobre todo el wifi y las redes móviles, y solo de vez en cuando el GPS. Así se ahorra energía, y por eso un recordatorio puede llegar unos minutos después de tu llegada. Pairlist pide que le avisen en un plazo de 30 segundos; Android decide cuándo comprueba tu ubicación.</p>`,
		},
		{
			title: "Los ajustes que necesita",
			html: `<ol><li><b>Ubicación: Permitir todo el tiempo.</b> Con «Permitir solo si la aplicación está en uso», no pasa nada mientras llevas el teléfono en el bolsillo. Android lo pide en un segundo paso, a menudo en una página de ajustes aparte.</li><li><b>Usar ubicación precisa.</b> Una posición aproximada puede desviarse más de un kilómetro, demasiado para una tienda.</li><li><b>Precisión de la ubicación</b> activada en los ajustes de ubicación del teléfono. Sin ella, los servicios de Play no pueden vigilar lugares.</li><li><b>Notificaciones</b> permitidas para la app.</li></ol>`,
		},
		{
			title: "Qué radio elegir",
			table: {
				head: ["Radio", "Adecuado para"],
				rows: [
					["100 m", "Un solo edificio en la ciudad, donde hay mucho wifi. Si pasas deprisa, puede que no se detecte tu llegada."],
					["250 m", "La mayoría de las tiendas, tu casa, la oficina. Pairlist empieza con este."],
					["500 m", "Centros comerciales, pueblos y lugares a los que llegas en coche."],
					["1000 m", "Estaciones de tren y todo aquello de lo que quieras enterarte con algo de antelación."],
				],
			},
			html: `<p>Si un recordatorio llega demasiado tarde, elige el radio inmediatamente mayor. Si suena cuando solo pasas cerca, elige uno menor o usa «Al salir» en lugar de «Al llegar».</p>`,
		},
		{
			title: "Por qué no llega un recordatorio",
			html: `<ul><li><b>Ya estás allí.</b> Crear la tarea cuando estás en el supermercado no cuenta como llegar. El recordatorio sonará la próxima vez que llegues.</li><li><b>Se ha forzado la detención de la app.</b> Entonces Android deja de vigilar sus lugares. Basta con abrir la app una vez para que Android vuelva a vigilar los lugares.</li><li><b>Se ha reiniciado el teléfono.</b> Hay que volver a registrar los lugares, algo que Pairlist hace automáticamente.</li><li><b>El ahorro de batería del fabricante.</b> Algunos teléfonos suspenden las apps que se usan poco. Excluye la app de la optimización de batería en los ajustes.</li><li><b>No hay servicios de Google Play.</b> En los teléfonos que no los tienen, los recordatorios por lugar de Pairlist no funcionan. Los recordatorios por hora sí.</li><li><b>Demasiados lugares.</b> Android permite 100 círculos por app. Pairlist vigila los 100 más recientes.</li></ul>`,
		},
		{
			title: "Qué pasa con tu ubicación",
			html: `<p>Depende de la app, así que compruébalo antes de permitir el acceso todo el tiempo. Pairlist comprueba en tu teléfono si estás en el lugar. Tu ubicación no se envía al servidor de Pairlist ni se guarda.</p>
<p>Lo que sí se guarda es el lugar que has elegido, junto con la tarea: nombre, coordenadas y radio. En un proyecto compartido, los demás miembros pueden verlo. Y cuando buscas una dirección, Android la consulta con su propio servicio, normalmente el de Google.</p>`,
		},
		{
			title: "Configura uno en Pairlist",
			html: `<ol><li>Abre una tarea en la {android}app para Android{/}, toca <b>Recordatorio</b> y después <b>En un lugar</b>.</li><li>Busca una dirección o usa tu ubicación actual.</li><li>Elige <b>Al llegar</b> o <b>Al salir</b> y ajusta el radio.</li><li>Cuando Android lo pida, permite el acceso a la ubicación <b>todo el tiempo</b>.</li></ol><p>Pruébalo con un lugar por el que vayas a pasar hoy antes de usarlo para algo importante.</p>`,
		},
	],
	end: { title: "Recuérdamelo en la tienda.", body: "Pairlist para Android es gratis, open source y funciona sin cuenta. Los recordatorios por lugar están incluidos." },
};

const it: typeof en = {
	title: "Promemoria per luogo su Android: come funzionano | Pairlist",
	description:
		"Perché su Android i promemoria per luogo arrivano in ritardo o non arrivano, quali impostazioni servono e che raggio scegliere, con un’app open source.",
	h1: "Promemoria per luogo su Android: come funzionano e perché non arrivano",
	lead: "“Ricordami di comprare il latte quando sono al supermercato” sembra semplice. Che il promemoria suoni dipende da tre autorizzazioni, dal raggio e da come il telefono risparmia batteria. Ecco che cosa abbiamo imparato implementando questa funzione in Pairlist.",
	sections: [
		{
			title: "Che cosa fa il telefono",
			html: `<p>Un’app che seguisse la tua posizione tutto il giorno scaricherebbe la batteria. Perciò delega il lavoro: consegna a Google Play Services un elenco di cerchi, ciascuno con un centro e un raggio, e viene risvegliata quando ne attraversi il bordo. In Android si chiama geofencing.</p>
<p>Play Services usa soprattutto il Wi-Fi e la rete mobile e solo ogni tanto il GPS. Così si risparmia energia, ed è il motivo per cui un promemoria può arrivare qualche minuto dopo il tuo arrivo. Pairlist chiede di essere avvisata entro 30 secondi; quando controllare la tua posizione lo decide Android.</p>`,
		},
		{
			title: "Le impostazioni necessarie",
			html: `<ol><li><b>Posizione: Consenti sempre.</b> Con “Consenti solo mentre usi l’app” non succede nulla finché il telefono è in tasca. Android lo chiede in un secondo passaggio, spesso in una pagina di impostazioni a parte.</li><li><b>Usa posizione esatta.</b> Una posizione approssimativa può discostarsi da quella reale di oltre un chilometro, troppo per un negozio.</li><li><b>Precisione della posizione</b> attivata nelle impostazioni di localizzazione del telefono. Senza, Play Services non può controllare i luoghi.</li><li><b>Notifiche</b> consentite per l’app.</li></ol>`,
		},
		{
			title: "Che raggio scegliere",
			table: {
				head: ["Raggio", "Adatto per"],
				rows: [
					["100 m", "Un singolo edificio in città, dove ci sono molte reti Wi-Fi. Se passi in fretta, il tuo passaggio potrebbe non essere rilevato."],
					["250 m", "La maggior parte dei negozi, casa, l’ufficio. Pairlist parte da questo."],
					["500 m", "Centri commerciali, paesi, posti in cui arrivi in auto."],
					["1.000 m", "Stazioni ferroviarie e altri luoghi per cui vuoi ricevere un avviso con un po’ di anticipo."],
				],
			},
			html: `<p>Se un promemoria arriva troppo tardi, scegli il raggio successivo più grande. Se suona quando stai solo passando, scegline uno più piccolo oppure usa “Alla partenza” invece di “All’arrivo”.</p>`,
		},
		{
			title: "Perché un promemoria non arriva",
			html: `<ul><li><b>Sei già sul posto.</b> Se crei l’attività mentre sei al supermercato, non conta come arrivo. Il promemoria suona al prossimo arrivo.</li><li><b>L’app è stata chiusa forzatamente.</b> Android smette di monitorare i luoghi registrati dall’app. Basta riaprire l’app perché il monitoraggio riprenda.</li><li><b>Il telefono è stato riavviato.</b> I luoghi vanno registrati di nuovo, e Pairlist lo fa automaticamente.</li><li><b>Risparmio energetico del produttore.</b> Alcuni telefoni mettono in sospensione le app usate di rado. Escludi l’app dall’ottimizzazione della batteria nelle impostazioni.</li><li><b>Manca Google Play Services.</b> Sui telefoni che non ce l’hanno, i promemoria per luogo di Pairlist non funzionano. Quelli a orario sì.</li><li><b>Troppi luoghi.</b> Android consente 100 cerchi per app. Pairlist controlla i 100 più recenti.</li></ul>`,
		},
		{
			title: "Che cosa succede alla tua posizione",
			html: `<p>Dipende dall’app, quindi controlla prima di consentire l’accesso continuo. Pairlist verifica sul telefono se sei nel luogo. La tua posizione non viene inviata al server di Pairlist né salvata.</p>
<p>Viene salvato il luogo che hai scelto, insieme all’attività: nome, coordinate e raggio. In un progetto condiviso lo vedono gli altri membri. E quando cerchi un indirizzo, Android lo cerca con un proprio servizio, di solito quello di Google.</p>`,
		},
		{
			title: "Impostane uno in Pairlist",
			html: `<ol><li>Apri un’attività nell’{android}app Android{/}, tocca <b>Promemoria</b> e poi <b>In un luogo</b>.</li><li>Cerca un indirizzo o usa la posizione attuale.</li><li>Scegli <b>All’arrivo</b> o <b>Alla partenza</b> e imposta il raggio.</li><li>Quando Android lo chiede, consenti l’accesso alla posizione <b>sempre</b>.</li></ol><p>Provalo con un luogo da cui passerai oggi, prima di farci affidamento per qualcosa di importante.</p>`,
		},
	],
	end: { title: "Ricordamelo al negozio.", body: "Pairlist per Android è gratuita, open source e funziona senza account. I promemoria per luogo sono inclusi." },
};

const nl: typeof en = {
	title: "Herinneringen op een locatie in Android: zo werkt het",
	description:
		"Waarom herinneringen op een locatie in Android laat of niet komen, welke instellingen nodig zijn en welke straal je kiest. Met een opensource-app.",
	h1: "Herinneringen op een locatie in Android: hoe ze werken en waarom ze soms uitblijven",
	lead: "‘Herinner me eraan melk te kopen als ik in de supermarkt ben’ klinkt eenvoudig. Of je de herinnering krijgt, hangt af van drie machtigingen, de straal en hoe je telefoon de batterij spaart. Dit hebben we geleerd toen we deze functie in Pairlist inbouwden.",
	sections: [
		{
			title: "Wat je telefoon doet",
			html: `<p>Een app die de hele dag je positie volgt, trekt de batterij leeg. Daarom besteedt hij het werk uit: hij geeft Google Play-services een lijst met cirkels, elk met een middelpunt en een straal, en wordt gewekt als je de grens van zo’n cirkel overschrijdt. In Android heet dat geofencing.</p>
<p>Play-services gebruikt vooral wifi en het mobiele netwerk en maar af en toe gps. Dat bespaart stroom, en daarom kan een herinnering een paar minuten na je aankomst komen. Pairlist vraagt om binnen 30 seconden een seintje; Android bepaalt wanneer je locatie wordt gecontroleerd.</p>`,
		},
		{
			title: "De instellingen die nodig zijn",
			html: `<ol><li><b>Locatie: Altijd toestaan.</b> Met ‘Alleen toestaan tijdens gebruik van de app’ gebeurt er niets zolang je telefoon in je zak zit. Android vraagt hier in een tweede stap om, vaak op een aparte instellingenpagina.</li><li><b>Exacte locatie gebruiken.</b> Een geschatte positie kan er meer dan een kilometer naast zitten, te veel voor een winkel.</li><li><b>Locatienauwkeurigheid</b> ingeschakeld in de locatie-instellingen van je telefoon. Zonder die instelling kan Play-services geen locaties in de gaten houden.</li><li><b>Meldingen</b> toegestaan voor de app.</li></ol>`,
		},
		{
			title: "Welke straal je kiest",
			table: {
				head: ["Straal", "Geschikt voor"],
				rows: [
					["100 m", "Eén gebouw in de stad, waar veel wifi is. Kan worden gemist als je snel voorbijkomt."],
					["250 m", "De meeste winkels, thuis, kantoor. Hiermee begint Pairlist."],
					["500 m", "Winkelcentra, dorpen, plekken waar je met de auto aankomt."],
					["1.000 m", "Stations en alles waarvoor je iets eerder een seintje wilt."],
				],
			},
			html: `<p>Komt een herinnering te laat, kies dan de volgende, grotere straal. Gaat hij af terwijl je alleen voorbijkomt, kies dan een kleinere of gebruik ‘Bij vertrek’ in plaats van ‘Bij aankomst’.</p>`,
		},
		{
			title: "Waarom een herinnering niet komt",
			html: `<ul><li><b>Je bent er al.</b> Maak je de taak aan terwijl je in de supermarkt bent, dan telt dat niet als aankomst. De herinnering komt bij je volgende aankomst.</li><li><b>De app is gedwongen gestopt.</b> Android houdt de locaties dan niet meer in de gaten. Open de app één keer en het werkt weer.</li><li><b>De telefoon is opnieuw opgestart.</b> De locaties moeten dan opnieuw worden aangemeld, wat Pairlist automatisch doet.</li><li><b>Batterijbesparing van de fabrikant.</b> Sommige telefoons zetten weinig gebruikte apps in de slaapstand. Sluit de app in de instellingen uit van batterijoptimalisatie.</li><li><b>Geen Google Play-services.</b> Op telefoons zonder die services werken herinneringen op een locatie niet in Pairlist. Herinneringen op een tijdstip werken wel.</li><li><b>Te veel locaties.</b> Android staat 100 cirkels per app toe. Pairlist houdt de 100 nieuwste in de gaten.</li></ul>`,
		},
		{
			title: "Wat er met je locatie gebeurt",
			html: `<p>Dat verschilt per app, dus controleer het voordat je altijd toegang toestaat. Pairlist controleert op je telefoon of je op de locatie bent. Je positie wordt niet naar de Pairlist-server gestuurd en niet opgeslagen.</p>
<p>De gekozen locatie wordt wel samen met de taak opgeslagen: naam, coördinaten en straal. In een gedeeld project kunnen de andere leden die zien. En als je een adres zoekt, zoekt Android dat op met zijn eigen dienst, meestal die van Google.</p>`,
		},
		{
			title: "Zo stel je er een in met Pairlist",
			html: `<ol><li>Open een taak in de {android}Android-app{/}, tik op <b>Herinnering</b> en dan op <b>Op een locatie</b>.</li><li>Zoek een adres of gebruik je huidige locatie.</li><li>Kies <b>Bij aankomst</b> of <b>Bij vertrek</b> en stel de straal in.</li><li>Vraagt Android erom, sta dan <b>altijd</b> toegang tot je locatie toe.</li></ol><p>Test het met een plek waar je vandaag langskomt, voordat je er bij iets belangrijks op vertrouwt.</p>`,
		},
	],
	end: { title: "Herinner me eraan bij de winkel.", body: "Pairlist voor Android is gratis, open source en werkt zonder account. Herinneringen op een locatie horen erbij." },
};

export default { en, de, fr, es, it, nl };
