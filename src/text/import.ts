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

export default { en, de };
