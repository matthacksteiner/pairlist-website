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

export default { en, de };
