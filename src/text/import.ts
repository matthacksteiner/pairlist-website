// {demo} and {guide} in the texts become links.
const en = {
	title: "Import Todoist projects into Pairlist (CSV or backup)",
	description:
		"Move your projects with a backup ZIP or CSV files. See what carries over, what ends up in notes and how to undo the import within 15 minutes.",
	h1: "Move your Todoist projects to Pairlist",
	lead: "Pairlist reads Todoist backups and project exports. You see every project and every date before anything is created, and you can undo the import within 15 minutes.",
	sections: [
		{
			title: "Export your data from Todoist",
			html: `<p>You need one of these two:</p><ul><li><b>A backup:</b> a ZIP file with all your projects. Todoist lists backups in its settings.</li><li><b>Single projects:</b> export a project as a CSV file from its menu in Todoist. You can select several files in Pairlist.</li></ul>`,
		},
		{
			title: "Import it into Pairlist",
			html: `<ol><li>Open your account menu and choose <b>Import from Todoist</b>. In the Android app without a server it is under <b>Lists → Settings</b>.</li><li>Pick the ZIP or the CSV files.</li><li>Select the projects you want and rename those that already exist.</li><li>Check the dates. For repeating tasks Pairlist suggests the next date.</li><li>With a server, match the people from Todoist to accounts in Pairlist, or leave their names in the notes.</li><li>Import. The projects stay private unless you share them.</li></ol>
<p>The files go to your own Pairlist server only. In the Android app without a server they do not leave the phone.</p>`,
		},
		{
			title: "What carries over",
			table: {
				head: ["In Todoist", "In Pairlist"],
				rows: [
					["Projects and sections", "Projects and sections"],
					["Tasks and nested tasks", "Tasks and subtasks"],
					["Descriptions, priorities, labels", "The same"],
					["Dates and recurrence", "Imported if recognised, otherwise saved in the notes"],
					["Time of day", "Becomes a reminder"],
					["Assignees", "Matched to an account, otherwise in the notes"],
					["Reminders", "In the notes"],
					["Task comments", "In the notes"],
					["Project comments", "In the project settings"],
					["Attached files", "Not copied"],
				],
			},
			html: `<p>Download attachments you still need from Todoist before you delete anything there.</p>`,
		},
		{
			title: "Limits and how to undo it",
			html: `<p>Each import is limited to 5 MiB, 100 CSV files and 15,000 rows. Split larger exports into several imports. Pairlist notices when you import the same project twice.</p>
<p>Either everything is imported or nothing. For 15 minutes you can undo the whole import in the dialog, as long as nobody has changed the projects.</p>`,
		},
	],
	note: "Pairlist is an independent open-source project. It is not affiliated with or endorsed by Doist, the maker of Todoist.",
	end: { title: "Try the import first.", body: "The import works in the demo as well. Your file is read in your browser and is gone when you reload." },
};

const de: typeof en = {
	title: "Todoist-Projekte in Pairlist importieren (CSV, Backup)",
	description:
		"Nimm deine Projekte als Backup-ZIP oder CSV mit. Was übernommen wird, was in den Notizen landet und wie du den Import 15 Minuten lang rückgängig machst.",
	h1: "Mit deinen Todoist-Projekten zu Pairlist umziehen",
	lead: "Pairlist liest Backups und Projekt-Exporte aus Todoist. Du siehst jedes Projekt und jeden Termin, bevor etwas angelegt wird, und kannst den Import 15 Minuten lang rückgängig machen.",
	sections: [
		{
			title: "Daten aus Todoist exportieren",
			html: `<p>Du brauchst eines von beiden:</p><ul><li><b>Ein Backup:</b> eine ZIP-Datei mit all deinen Projekten. Du findest die Backups in den Einstellungen von Todoist.</li><li><b>Einzelne Projekte:</b> Exportiere ein Projekt in Todoist über sein Menü als CSV-Datei. In Pairlist kannst du mehrere Dateien auswählen.</li></ul>`,
		},
		{
			title: "In Pairlist importieren",
			html: `<ol><li>Öffne das Kontomenü und wähle <b>Aus Todoist importieren</b>. In der Android-App ohne Server steht es unter <b>Listen → Einstellungen</b>.</li><li>Wähle die ZIP oder die CSV-Dateien.</li><li>Markiere die Projekte, die du übernehmen willst, und benenne um, was es schon gibt.</li><li>Prüfe die Termine. Bei wiederkehrenden Aufgaben schlägt Pairlist den nächsten vor.</li><li>Mit Server ordnest du die Personen aus Todoist den Konten in Pairlist zu oder lässt ihre Namen in den Notizen.</li><li>Importiere. Die Projekte bleiben privat, solange du sie nicht teilst.</li></ol>
<p>Die Dateien gehen nur an deinen eigenen Pairlist-Server. In der Android-App ohne Server verlassen sie das Handy nicht.</p>`,
		},
		{
			title: "Was übernommen wird",
			table: {
				head: ["In Todoist", "In Pairlist"],
				rows: [
					["Projekte und Abschnitte", "Projekte und Abschnitte"],
					["Aufgaben und verschachtelte Aufgaben", "Aufgaben und Unteraufgaben"],
					["Beschreibungen, Prioritäten, Etiketten", "Unverändert"],
					["Termine und Wiederholungen", "Eingetragen, wenn Pairlist sie versteht, sonst in den Notizen"],
					["Uhrzeit", "Wird zur Erinnerung"],
					["Zugewiesene Personen", "Einem Konto zugeordnet, sonst in den Notizen"],
					["Erinnerungen", "In den Notizen"],
					["Kommentare zu Aufgaben", "In den Notizen"],
					["Kommentare zu Projekten", "In den Projekteinstellungen"],
					["Angehängte Dateien", "Werden nicht kopiert"],
				],
			},
			html: `<p>Lade Anhänge, die du noch brauchst, aus Todoist herunter, bevor du dort etwas löschst.</p>`,
		},
		{
			title: "Limits und Rückgängigmachen",
			html: `<p>Ein Import fasst bis zu 5 MiB, 100 CSV-Dateien und 15.000 Zeilen. Größere Exporte teilst du auf mehrere Importe auf. Importierst du ein Projekt doppelt, merkt Pairlist das.</p>
<p>Es wird entweder alles importiert oder nichts. 15 Minuten lang kannst du den ganzen Import im selben Dialog wieder entfernen, solange niemand die Projekte geändert hat.</p>`,
		},
	],
	note: "Pairlist ist ein unabhängiges Open-Source-Projekt. Es gehört nicht zu Doist, dem Hersteller von Todoist, und wird von Doist nicht unterstützt.",
	end: { title: "Probier den Import erst aus.", body: "Der Import funktioniert auch in der Demo. Deine Datei wird im Browser gelesen und ist nach dem Neuladen weg." },
};

const fr: typeof en = {
	title: "Importer des projets Todoist dans Pairlist (CSV ou ZIP)",
	description:
		"Transférez vos projets avec une sauvegarde ZIP ou des fichiers CSV. Ce qui est repris, ce qui finit dans les notes et comment annuler sous 15 minutes.",
	h1: "Transférez vos projets Todoist vers Pairlist",
	lead: "Pairlist lit les sauvegardes et les exports de projets de Todoist. Vous voyez chaque projet et chaque date avant toute création, et vous pouvez annuler l’import pendant 15 minutes.",
	sections: [
		{
			title: "Exporter vos données de Todoist",
			html: `<p>Il vous faut l’un des deux :</p><ul><li><b>Une sauvegarde :</b> un fichier ZIP avec tous vos projets. Todoist liste les sauvegardes dans ses réglages.</li><li><b>Des projets individuels :</b> exportez un projet au format CSV depuis son menu dans Todoist. Dans Pairlist, vous pouvez sélectionner plusieurs fichiers.</li></ul>`,
		},
		{
			title: "Les importer dans Pairlist",
			html: `<ol><li>Ouvrez le menu de votre compte et choisissez <b>Importer depuis Todoist</b>. Dans l’application Android sans serveur, l’option se trouve sous <b>Listes → Paramètres</b>.</li><li>Choisissez le ZIP ou les fichiers CSV.</li><li>Sélectionnez les projets voulus et renommez ceux qui existent déjà.</li><li>Vérifiez les dates. Pour les tâches récurrentes, Pairlist propose la prochaine date.</li><li>Avec un serveur, associez les personnes de Todoist à des comptes Pairlist, ou laissez leurs noms dans les notes.</li><li>Importez. Les projets restent privés tant que vous ne les partagez pas.</li></ol>
<p>Les fichiers ne sont envoyés qu’à votre propre serveur Pairlist. Dans l’application Android sans serveur, ils ne quittent pas le téléphone.</p>`,
		},
		{
			title: "Ce qui est repris",
			table: {
				head: ["Dans Todoist", "Dans Pairlist"],
				rows: [
					["Projets et sections", "Projets et sections"],
					["Tâches et tâches imbriquées", "Tâches et sous-tâches"],
					["Descriptions, priorités, étiquettes", "À l’identique"],
					["Dates et répétitions", "Importées si elles sont reconnues, sinon conservées dans les notes"],
					["Heure", "Devient un rappel"],
					["Personnes assignées", "Associées à un compte, sinon dans les notes"],
					["Rappels", "Dans les notes"],
					["Commentaires de tâche", "Dans les notes"],
					["Commentaires de projet", "Dans les réglages du projet"],
					["Fichiers joints", "Non copiés"],
				],
			},
			html: `<p>Téléchargez depuis Todoist les pièces jointes dont vous avez encore besoin avant d’y supprimer quoi que ce soit.</p>`,
		},
		{
			title: "Limites et annulation",
			html: `<p>Chaque import est limité à 5 Mio, 100 fichiers CSV et 15 000 lignes. Répartissez un export plus volumineux en plusieurs imports. Pairlist détecte quand vous importez deux fois le même projet.</p>
<p>Tout est importé, ou rien. Pendant 15 minutes, vous pouvez annuler l’import entier dans la boîte de dialogue, tant que personne n’a modifié les projets.</p>`,
		},
	],
	note: "Pairlist est un projet open source indépendant. Il n’est ni affilié à Doist, l’éditeur de Todoist, ni approuvé par cette entreprise.",
	end: { title: "Essayez d’abord l’import.", body: "L’import fonctionne aussi dans la démo. Votre fichier est lu dans votre navigateur et disparaît quand vous rechargez la page." },
};

const es: typeof en = {
	title: "Importar proyectos de Todoist a Pairlist (CSV o copia)",
	description:
		"Importa una copia de seguridad en ZIP o archivos CSV. Qué se conserva, qué pasa a las notas y cómo deshacer la importación en un plazo de 15 minutos.",
	h1: "Pasa tus proyectos de Todoist a Pairlist",
	lead: "Pairlist lee copias de seguridad y exportaciones de proyectos de Todoist. Ves cada proyecto y cada fecha antes de que se cree nada, y puedes deshacer la importación durante 15 minutos.",
	sections: [
		{
			title: "Exporta tus datos de Todoist",
			html: `<p>Necesitas una de estas dos cosas:</p><ul><li><b>Una copia de seguridad:</b> un archivo ZIP con todos tus proyectos. Todoist muestra las copias en sus ajustes.</li><li><b>Proyectos sueltos:</b> exporta un proyecto como archivo CSV desde su menú en Todoist. En Pairlist puedes seleccionar varios archivos.</li></ul>`,
		},
		{
			title: "Impórtalos en Pairlist",
			html: `<ol><li>Abre el menú de tu cuenta y elige <b>Importar desde Todoist</b>. En la app para Android sin servidor está en <b>Listas → Ajustes</b>.</li><li>Elige el ZIP o los archivos CSV.</li><li>Selecciona los proyectos que quieras y cambia el nombre de los que ya existan.</li><li>Revisa las fechas. En las tareas recurrentes, Pairlist propone la próxima fecha.</li><li>Con servidor, asocia a las personas de Todoist con cuentas de Pairlist o deja sus nombres en las notas.</li><li>Importa. Los proyectos son privados salvo que los compartas.</li></ol>
<p>Los archivos solo van a tu propio servidor de Pairlist. En la app para Android sin servidor no salen del teléfono.</p>`,
		},
		{
			title: "Qué se conserva",
			table: {
				head: ["En Todoist", "En Pairlist"],
				rows: [
					["Proyectos y secciones", "Proyectos y secciones"],
					["Tareas y tareas anidadas", "Tareas y subtareas"],
					["Descripciones, prioridades y etiquetas", "Igual"],
					["Fechas y repeticiones", "Se importan si se reconocen; si no, se guardan en las notas"],
					["Hora del día", "Se convierte en un recordatorio"],
					["Personas asignadas", "Se asocian a una cuenta; si no, van a las notas"],
					["Recordatorios", "En las notas"],
					["Comentarios de tareas", "En las notas"],
					["Comentarios de proyecto", "En los ajustes del proyecto"],
					["Archivos adjuntos", "No se copian"],
				],
			},
			html: `<p>Descarga de Todoist los adjuntos que aún necesites antes de borrar nada allí.</p>`,
		},
		{
			title: "Límites y cómo deshacer la importación",
			html: `<p>Cada importación admite como máximo 5 MiB, 100 archivos CSV y 15 000 filas. Divide las exportaciones más grandes en varias importaciones. Pairlist detecta si importas dos veces el mismo proyecto.</p>
<p>Se importa todo o nada. Durante 15 minutos puedes deshacer la importación entera desde el cuadro de diálogo, siempre que nadie haya modificado los proyectos.</p>`,
		},
	],
	note: "Pairlist es un proyecto open source independiente. No está afiliado a Doist, la empresa creadora de Todoist, ni cuenta con su respaldo.",
	end: { title: "Prueba antes la importación.", body: "La importación también funciona en la demo. Tu archivo se lee en el navegador y desaparece al recargar." },
};

const it: typeof en = {
	title: "Importare progetti Todoist in Pairlist (CSV o backup)",
	description:
		"Sposta i tuoi progetti con un backup ZIP o file CSV. Scopri cosa viene trasferito, cosa finisce nelle note e come annullare l’importazione entro 15 minuti.",
	h1: "Sposta i tuoi progetti Todoist in Pairlist",
	lead: "Pairlist legge i backup e le esportazioni dei progetti di Todoist. Vedi ogni progetto e ogni data prima che venga creato qualcosa, e puoi annullare l’importazione entro 15 minuti.",
	sections: [
		{
			title: "Esporta i tuoi dati da Todoist",
			html: `<p>Ti serve una di queste due cose:</p><ul><li><b>Un backup:</b> un file ZIP con tutti i tuoi progetti. Todoist elenca i backup nelle sue impostazioni.</li><li><b>Singoli progetti:</b> esporta un progetto come file CSV dal suo menu in Todoist. In Pairlist puoi selezionare più file.</li></ul>`,
		},
		{
			title: "Importali in Pairlist",
			html: `<ol><li>Apri il menu dell’account e scegli <b>Importa da Todoist</b>. Nell’app Android senza server si trova in <b>Elenchi → Impostazioni</b>.</li><li>Scegli lo ZIP o i file CSV.</li><li>Seleziona i progetti che vuoi e rinomina quelli che esistono già.</li><li>Controlla le date. Per le attività ricorrenti Pairlist suggerisce la prossima data.</li><li>Con un server, abbina le persone di Todoist agli account di Pairlist oppure lascia i loro nomi nelle note.</li><li>Importa. I progetti restano privati finché non li condividi.</li></ol>
<p>I file vanno solo al tuo server Pairlist. Nell’app Android senza server non lasciano il telefono.</p>`,
		},
		{
			title: "Che cosa viene trasferito",
			table: {
				head: ["In Todoist", "In Pairlist"],
				rows: [
					["Progetti e sezioni", "Progetti e sezioni"],
					["Attività e attività annidate", "Attività e sottoattività"],
					["Descrizioni, priorità, etichette", "Invariate"],
					["Date e ricorrenze", "Importate se riconosciute, altrimenti salvate nelle note"],
					["Orario", "Diventa un promemoria"],
					["Persone assegnate", "Abbinate a un account, altrimenti nelle note"],
					["Promemoria", "Nelle note"],
					["Commenti alle attività", "Nelle note"],
					["Commenti ai progetti", "Nelle impostazioni del progetto"],
					["File allegati", "Non copiati"],
				],
			},
			html: `<p>Prima di eliminare qualsiasi cosa da Todoist, scarica gli allegati che ti servono ancora.</p>`,
		},
		{
			title: "Limiti e annullamento",
			html: `<p>Ogni importazione è limitata a 5 MiB, 100 file CSV e 15.000 righe. Dividi le esportazioni più grandi in più importazioni. Pairlist si accorge se importi due volte lo stesso progetto.</p>
<p>Viene importato tutto oppure niente. Per 15 minuti puoi annullare l’intera importazione dalla finestra di dialogo, purché nessuno abbia modificato i progetti.</p>`,
		},
	],
	note: "Pairlist è un progetto open source indipendente, non affiliato a Doist, l’azienda che produce Todoist, né approvato da essa.",
	end: { title: "Prima prova l’importazione.", body: "L’importazione funziona anche nella demo. Il file viene letto nel browser e sparisce quando ricarichi la pagina." },
};

const nl: typeof en = {
	title: "Todoist-projecten importeren in Pairlist (CSV of back-up)",
	description:
		"Verhuis je projecten met een back-up (ZIP) of CSV-bestanden. Zie wat meekomt, wat in de notities belandt en hoe je de import binnen 15 minuten terugdraait.",
	h1: "Verhuis je Todoist-projecten naar Pairlist",
	lead: "Pairlist leest Todoist-back-ups en projectexports. Je ziet elk project en elke datum voordat er iets wordt aangemaakt, en je kunt de import binnen 15 minuten ongedaan maken.",
	sections: [
		{
			title: "Exporteer je gegevens uit Todoist",
			html: `<p>Je hebt een van deze twee nodig:</p><ul><li><b>Een back-up:</b> een ZIP-bestand met al je projecten. De back-ups vind je in de instellingen van Todoist.</li><li><b>Losse projecten:</b> exporteer een project als CSV-bestand via het projectmenu in Todoist. In Pairlist kun je meerdere bestanden kiezen.</li></ul>`,
		},
		{
			title: "Importeer in Pairlist",
			html: `<ol><li>Open je accountmenu en kies <b>Importeren uit Todoist</b>. In de Android-app zonder server vind je dit onder <b>Lijsten → Instellingen</b>.</li><li>Kies de ZIP of de CSV-bestanden.</li><li>Selecteer de projecten die je wilt en geef projecten die al bestaan een andere naam.</li><li>Controleer de datums. Voor terugkerende taken stelt Pairlist de volgende datum voor.</li><li>Met een server koppel je de personen uit Todoist aan accounts in Pairlist, of je laat hun namen in de notities staan.</li><li>Importeer. De projecten blijven privé, tenzij je ze deelt.</li></ol>
<p>De bestanden gaan alleen naar je eigen Pairlist-server. In de Android-app zonder server verlaten ze de telefoon niet.</p>`,
		},
		{
			title: "Wat meekomt",
			table: {
				head: ["In Todoist", "In Pairlist"],
				rows: [
					["Projecten en secties", "Projecten en secties"],
					["Taken en geneste taken", "Taken en subtaken"],
					["Beschrijvingen, prioriteiten, labels", "Hetzelfde"],
					["Datums en herhalingen", "Overgenomen als ze worden herkend, anders bewaard in de notities"],
					["Tijdstip", "Wordt een herinnering"],
					["Toegewezen personen", "Gekoppeld aan een account, anders in de notities"],
					["Herinneringen", "In de notities"],
					["Opmerkingen bij taken", "In de notities"],
					["Opmerkingen bij projecten", "In de projectinstellingen"],
					["Bijgevoegde bestanden", "Worden niet gekopieerd"],
				],
			},
			html: `<p>Download bijlagen die je nog nodig hebt uit Todoist voordat je daar iets verwijdert.</p>`,
		},
		{
			title: "Limieten en ongedaan maken",
			html: `<p>Elke import is beperkt tot 5 MiB, 100 CSV-bestanden en 15.000 rijen. Verdeel grotere exports over meerdere imports. Pairlist merkt het als je hetzelfde project twee keer importeert.</p>
<p>Alles wordt geïmporteerd, of niets. Je kunt de hele import 15 minuten lang in het dialoogvenster ongedaan maken, zolang niemand de projecten heeft gewijzigd.</p>`,
		},
	],
	note: "Pairlist is een onafhankelijk opensourceproject. Het is niet verbonden aan Doist, de maker van Todoist, en wordt niet door Doist onderschreven.",
	end: { title: "Probeer de import eerst.", body: "De import werkt ook in de demo. Je bestand wordt in je browser gelezen en is weg als je de pagina herlaadt." },
};

export default { en, de, fr, es, it, nl };
