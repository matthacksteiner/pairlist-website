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
<p>There are no analytics, no advertising and no embedded content from other companies. Fonts and images come from this website. Links to GitHub and Cloudflare lead to their websites, where their rules apply.</p>
<p>If your browser is set to a different language than the page, a bar suggests the page in your language. Your browser decides that itself. If you close the bar, your browser remembers it in its local storage. None of this is sent anywhere.</p>`,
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
<p>Statistik und Werbung gibt es hier nicht, und auch Inhalte anderer Firmen sind nicht eingebettet. Schriften und Bilder kommen von dieser Website. Links zu GitHub und Cloudflare führen auf andere Websites, und dort gelten deren Regeln.</p>
<p>Ist dein Browser auf eine andere Sprache eingestellt als die Seite, schlägt dir eine Leiste die Seite in deiner Sprache vor. Das entscheidet dein Browser selbst. Schließt du die Leiste, merkt er sich das in seinem Local Storage. Gesendet wird davon nichts.</p>`,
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

const fr: typeof en = {
	title: "Confidentialité du site et de l’appli | Pairlist",
	description:
		"Ce site ne dépose aucun cookie et ne mesure pas l’audience. Vos tâches restent sur votre téléphone, votre serveur ou votre compte Cloudflare.",
	h1: "Confidentialité",
	lead: "Ce site web ne dépose aucun cookie et ne compte pas les visiteurs. Vos tâches ne parviennent jamais aux personnes qui créent Pairlist.",
	sections: [
		{
			title: "Ce site web",
			html: `<p>pairlist.app est hébergé par Cloudflare. Quand vous ouvrez une page, Cloudflare traite votre adresse IP, l’adresse de la page et des informations sur votre navigateur, afin de vous transmettre la page et de repousser les attaques. Ce traitement est techniquement nécessaire. <a href="https://www.cloudflare.com/fr-fr/privacypolicy/">Politique de confidentialité de Cloudflare</a></p>
<p>Il n’y a ni mesure d’audience, ni publicité, ni contenu intégré d’autres entreprises. Les polices et les images proviennent de ce site. Les liens vers GitHub et Cloudflare mènent à leurs sites, où leurs règles s’appliquent.</p>
<p>Si votre navigateur est réglé sur une autre langue que celle de la page, un bandeau vous propose la page dans votre langue. C’est votre navigateur qui en décide. Si vous fermez le bandeau, il le retient dans son stockage local (local storage). Rien de tout cela n’est envoyé.</p>`,
		},
		{
			title: "La démo",
			html: `<p>La démo fonctionne entièrement dans votre navigateur. Ce que vous saisissez est gardé dans la mémoire de l’onglet et dans son stockage de session (session storage), et n’est envoyé nulle part. Recharger la page réinitialise la démo ; fermer l’onglet efface tout. Si vous configurez un service vocal dans la démo, les enregistrements sont envoyés à ce service.</p>`,
		},
		{
			title: "L’application sur votre téléphone",
			html: `<p>Sans serveur, vos tâches sont stockées sur le téléphone. Si la sauvegarde Android est activée, Android peut les enregistrer sur votre compte Google. L’application ne contacte des services externes que dans les cas suivants :</p>
<ul><li><b>GitHub</b>, au plus une fois par jour, pour chercher une nouvelle version. Vous pouvez désactiver cette recherche.</li><li><b>Les services Google Play</b>, si vous créez des rappels selon le lieu. Votre position n’est pas envoyée au serveur Pairlist.</li><li><b>La recherche d’adresse d’Android</b>, généralement celle de Google, quand vous cherchez un lieu.</li><li><b>Votre service vocal</b>, si vous en avez configuré un pour la saisie vocale.</li></ul>`,
		},
		{
			title: "Un serveur Pairlist",
			html: `<p>La personne ou l’organisme qui exploite un serveur Pairlist est responsable des données qui s’y trouvent et peut y accéder. Le projet n’a accès à aucun de ces serveurs et n’en reçoit aucune statistique. Sur Cloudflare, les données se trouvent dans le compte de la personne qui a effectué l’installation. Ce qui est enregistré exactement, et pendant combien de temps, est décrit dans {security}le modèle de sécurité (en anglais){/}.</p>`,
		},
		{
			title: "Responsable du traitement et vos droits",
			html: `<p>Responsable du traitement pour ce site web : Matthias Hacksteiner. L’adresse postale et l’adresse e-mail figurent dans les {imprint}mentions légales{/}. Le traitement des données de connexion a pour base juridique l’intérêt légitime à mettre le site à disposition et à en assurer la sécurité (art. 6, paragraphe 1, point f), du RGPD).</p>
<p>Vous pouvez demander l’accès à vos données, leur rectification ou leur effacement, demander la limitation de leur traitement ou vous y opposer. Vous pouvez aussi introduire une réclamation auprès d’une autorité de contrôle. En Autriche, il s’agit de la <a href="https://www.dsb.gv.at/">Datenschutzbehörde</a>.</p>`,
		},
	],
};

const es: typeof en = {
	title: "Privacidad: qué guardan la web y Pairlist | Pairlist",
	description:
		"Esta web no usa cookies ni analítica. Tus tareas se quedan en tu teléfono, en tu servidor o en tu cuenta de Cloudflare. Los detalles, en lenguaje claro.",
	h1: "Privacidad",
	lead: "Esta web no instala cookies ni cuenta cuántas personas la visitan. Tus tareas nunca llegan a quienes desarrollan Pairlist.",
	sections: [
		{
			title: "Esta web",
			html: `<p>pairlist.app está alojada en Cloudflare. Cuando abres una página, Cloudflare trata tu dirección IP, la dirección de la página e información sobre tu navegador para mostrarte la página y repeler ataques. Es técnicamente necesario. <a href="https://www.cloudflare.com/privacypolicy/">Política de privacidad de Cloudflare</a></p>
<p>No hay analítica, publicidad ni contenido incrustado de otras empresas. Las tipografías y las imágenes proceden de esta web. Los enlaces a GitHub y Cloudflare llevan a sus sitios web, donde se aplican sus normas.</p>
<p>Si tu navegador está configurado en un idioma distinto al de la página, una barra te sugiere la página en tu idioma. Eso lo decide tu propio navegador. Si cierras la barra, el navegador lo recuerda en su almacenamiento local. Nada de esto se envía a ningún sitio.</p>`,
		},
		{
			title: "La demo",
			html: `<p>La demo se ejecuta por completo en tu navegador. Lo que escribes se guarda en la memoria de la pestaña y en su almacenamiento de sesión, y no se envía a ningún sitio. Al recargar la página, la demo empieza de cero; al cerrar la pestaña, se borra todo. Si configuras un servicio de voz en la demo, las grabaciones se envían a ese servicio.</p>`,
		},
		{
			title: "La app en tu teléfono",
			html: `<p>Sin servidor, tus tareas se guardan en el teléfono. Si la copia de seguridad de Android está activada, Android puede guardarlas en tu cuenta de Google. La app solo se comunica con servicios externos en los siguientes casos:</p>
<ul><li><b>GitHub</b>, como máximo una vez al día, para buscar una versión nueva. Puedes desactivarlo.</li><li><b>Los servicios de Google Play</b>, si configuras recordatorios por lugar. Tu posición no se envía al servidor de Pairlist.</li><li><b>La búsqueda de direcciones de Android</b>, normalmente la de Google, cuando buscas un lugar.</li><li><b>Tu servicio de voz</b>, si has configurado uno para la entrada por voz.</li></ul>`,
		},
		{
			title: "Un servidor de Pairlist",
			html: `<p>Quien gestiona un servidor de Pairlist es responsable de los datos que contiene y puede acceder a ellos. El proyecto no tiene acceso a ninguno de estos servidores ni recibe estadísticas de ellos. En Cloudflare, los datos están en la cuenta de la persona que lo configuró. Qué se guarda exactamente y durante cuánto tiempo se describe en {security}el modelo de seguridad (en inglés){/}.</p>`,
		},
		{
			title: "Responsable del tratamiento y tus derechos",
			html: `<p>El responsable del tratamiento de los datos de esta web es Matthias Hacksteiner. La dirección postal y la de correo electrónico figuran en el {imprint}aviso legal{/}. La base jurídica del tratamiento de los datos de conexión es el interés legítimo en ofrecer el sitio y mantenerlo seguro (artículo 6, apartado 1, letra f, del RGPD).</p>
<p>Puedes solicitar el acceso a tus datos, su rectificación o su supresión, pedir la limitación de su tratamiento u oponerte a él. También puedes presentar una reclamación ante una autoridad de control en materia de protección de datos. En Austria es la <a href="https://www.dsb.gv.at/">Datenschutzbehörde</a>.</p>`,
		},
	],
};

const it: typeof en = {
	title: "Privacy: cosa salvano il sito e Pairlist | Pairlist",
	description:
		"Questo sito non usa cookie né strumenti di analisi. Le tue attività restano sul tuo telefono, sul tuo server o nel tuo account Cloudflare. I dettagli.",
	h1: "Privacy",
	lead: "Questo sito non imposta cookie e non conta i visitatori. Le tue attività non arrivano mai a chi sviluppa Pairlist.",
	sections: [
		{
			title: "Questo sito",
			html: `<p>pairlist.app è ospitato da Cloudflare. Quando apri una pagina, Cloudflare tratta il tuo indirizzo IP, l’indirizzo della pagina e informazioni sul tuo browser, per fornire la pagina e respingere gli attacchi. È tecnicamente necessario. <a href="https://www.cloudflare.com/privacypolicy/">Informativa sulla privacy di Cloudflare</a></p>
<p>Non ci sono strumenti di analisi, pubblicità né contenuti incorporati di altre aziende. Font e immagini provengono da questo sito. I link a GitHub e Cloudflare portano ai loro siti, dove valgono le loro regole.</p>
<p>Se il tuo browser è impostato su una lingua diversa da quella della pagina, una barra ti suggerisce la pagina nella tua lingua. È il browser stesso a deciderlo. Se chiudi la barra, il browser lo ricorda nel suo local storage. Nulla di tutto questo viene inviato.</p>`,
		},
		{
			title: "La demo",
			html: `<p>La demo funziona interamente nel tuo browser. Quello che scrivi resta nella memoria della scheda e nel suo session storage e non viene inviato da nessuna parte. Se ricarichi la pagina, la demo riparte da zero; chiudendo la scheda si cancella tutto. Se configuri un servizio vocale nella demo, le registrazioni vengono inviate a quel servizio.</p>`,
		},
		{
			title: "L’app sul tuo telefono",
			html: `<p>Senza server, le tue attività sono salvate sul telefono. Se il backup di Android è attivo, Android può salvarle nel tuo account Google. L’app contatta servizi esterni solo nei seguenti casi:</p>
<ul><li><b>GitHub</b>, al massimo una volta al giorno, per cercare una nuova versione. Puoi disattivare il controllo degli aggiornamenti.</li><li><b>Google Play Services</b>, se imposti promemoria per luogo. La tua posizione non viene inviata al server di Pairlist.</li><li><b>La ricerca di indirizzi di Android</b>, di solito di Google, quando cerchi un luogo.</li><li><b>Il tuo servizio vocale</b>, se ne configuri uno per l’input vocale.</li></ul>`,
		},
		{
			title: "Un server Pairlist",
			html: `<p>Chi gestisce un server Pairlist è responsabile dei dati che vi si trovano e può accedervi. Il progetto non ha accesso a nessuno di questi server e non ne riceve statistiche. Su Cloudflare, i dati si trovano nell’account di chi ha configurato il server. Che cosa viene salvato esattamente e per quanto tempo è descritto nel {security}modello di sicurezza (in inglese){/}.</p>`,
		},
		{
			title: "Il titolare del trattamento e i tuoi diritti",
			html: `<p>La titolarità del trattamento dei dati di questo sito spetta a Matthias Hacksteiner. L’indirizzo postale e quello e-mail si trovano nelle {imprint}note legali{/}. La base giuridica del trattamento dei dati di connessione è il legittimo interesse a fornire il sito e a mantenerlo sicuro (art. 6, par. 1, lett. f) GDPR).</p>
<p>Puoi chiedere l’accesso ai tuoi dati, la loro rettifica o cancellazione, la limitazione del trattamento oppure opporti al trattamento. Puoi anche proporre reclamo a un’autorità di controllo per la protezione dei dati. In Austria è la <a href="https://www.dsb.gv.at/">Datenschutzbehörde</a>.</p>`,
		},
	],
};

const nl: typeof en = {
	title: "Privacy: wat de website en Pairlist opslaan | Pairlist",
	description:
		"Deze website plaatst geen cookies en gebruikt geen analytics. Je taken blijven op je telefoon, je server of in je Cloudflare-account. Helder uitgelegd.",
	h1: "Privacy",
	lead: "Deze website plaatst geen cookies en telt geen bezoekers. Je taken komen nooit bij de makers van Pairlist terecht.",
	sections: [
		{
			title: "Deze website",
			html: `<p>pairlist.app wordt gehost door Cloudflare. Open je een pagina, dan verwerkt Cloudflare je IP-adres, het adres van de pagina en gegevens over je browser, om de pagina te leveren en aanvallen af te weren. Dat is technisch noodzakelijk. <a href="https://www.cloudflare.com/privacypolicy/">Privacybeleid van Cloudflare (in het Engels)</a></p>
<p>Er zijn geen analytics, geen reclame en geen ingesloten inhoud van andere bedrijven. Lettertypen en afbeeldingen komen van deze website. Links naar GitHub en Cloudflare leiden naar hun websites, waar hun regels gelden.</p>
<p>Staat je browser ingesteld op een andere taal dan de pagina, dan stelt een balk de pagina in jouw taal voor. Dat bepaalt je browser zelf. Sluit je de balk, dan onthoudt je browser dat in de lokale opslag. Niets hiervan wordt verstuurd.</p>`,
		},
		{
			title: "De demo",
			html: `<p>De demo draait volledig in je browser. Wat je typt, blijft in het geheugen van het tabblad en in de sessieopslag ervan en wordt nergens naartoe gestuurd. Als je de pagina herlaadt, begint de demo opnieuw; als je het tabblad sluit, is alles weg. Stel je in de demo een spraakdienst in, dan gaan opnames naar die dienst.</p>`,
		},
		{
			title: "De app op je telefoon",
			html: `<p>Zonder server worden je taken op de telefoon opgeslagen. Staat de Android-back-up aan, dan kan Android ze in je Google-account bewaren. De app maakt alleen in de volgende gevallen verbinding met externe diensten:</p>
<ul><li><b>GitHub</b>, hoogstens één keer per dag, om naar een nieuwe versie te zoeken. Je kunt dat uitschakelen.</li><li><b>Google Play-services</b>, als je herinneringen op een locatie instelt. Je positie wordt niet naar de Pairlist-server gestuurd.</li><li><b>De adreszoekfunctie van Android</b>, meestal die van Google, als je een plaats zoekt.</li><li><b>Jouw spraakdienst</b>, als je er een voor spraakinvoer hebt ingesteld.</li></ul>`,
		},
		{
			title: "Een Pairlist-server",
			html: `<p>Wie een Pairlist-server beheert, is verantwoordelijk voor de gegevens daarop en heeft er toegang toe. Het project heeft geen toegang tot deze servers en ontvangt er geen statistieken van. Bij Cloudflare staan de gegevens in het account van degene die de server heeft ingesteld. Wat er precies wordt opgeslagen en hoe lang, staat in {security}het beveiligingsmodel (in het Engels){/}.</p>`,
		},
		{
			title: "Verantwoordelijke en je rechten",
			html: `<p>De verwerkingsverantwoordelijke voor deze website is Matthias Hacksteiner. Het post- en e-mailadres staan in het {imprint}colofon{/}. De grondslag voor de verwerking van de verbindingsgegevens is het gerechtvaardigde belang om de website te leveren en te beveiligen (artikel 6, lid 1, onder f, AVG).</p>
<p>Je kunt verzoeken om inzage in je gegevens, om rectificatie of wissing ervan of om beperking van de verwerking. Je kunt ook bezwaar maken tegen de verwerking. Je kunt ook een klacht indienen bij een toezichthoudende autoriteit voor gegevensbescherming. In Oostenrijk is dat de <a href="https://www.dsb.gv.at/">Datenschutzbehörde</a>.</p>`,
		},
	],
};

export default { en, de, fr, es, it, nl };
