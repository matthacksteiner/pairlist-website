// The frame around the documentation: its start page, and names, titles and descriptions of its pages.
const en = {
	title: "Documentation: use, host and maintain Pairlist | Pairlist",
	description:
		"The Pairlist documentation: a user guide for the browser and Android, server settings, backups and updates, and answers for common problems.",
	h1: "Documentation",
	lead: "How to use Pairlist, run a server and get out of trouble.",
	chapters: "On this page",
	improve: "Improve this page on GitHub",
	outdated: "This translation is older than the English version.",
	original: "Read it in English",
	developers: "For developers",
	code: {
		architecture: ["Architecture", "A map of the code."],
		offline: ["Offline mode", "How changes sync after a break."],
		android: ["Android app", "Building, testing and releasing it."],
		contributing: ["Contributing", "Development setup and tests."],
	},
	pages: {
		"user-guide": {
			name: "User guide",
			title: "User guide: tasks, sharing, reminders, voice | Pairlist",
			description: "How to use Pairlist in the browser and on Android: quick input, sharing, recurring tasks, reminders, voice input, backups and the Todoist import.",
		},
		configuration: {
			name: "Configuration",
			title: "Configuration: Docker, nginx and Cloudflare | Pairlist",
			description: "Every setting of a Pairlist server and the ways to run it: Docker Compose with Caddy, behind nginx, without Docker or on Cloudflare Workers.",
		},
		operations: {
			name: "Operations",
			title: "Operations: deploy, back up, restore, update | Pairlist",
			description: "Step-by-step procedures for a Pairlist server: deployment scripts, nginx, daily backups, recovery into a fresh project and Cloudflare operations.",
		},
		troubleshooting: {
			name: "Troubleshooting",
			title: "Troubleshooting a self-hosted Pairlist server | Pairlist",
			description: "Answers for common problems with Pairlist: ports in use, certificates, sign-in, reminders that do not arrive and errors on Cloudflare Workers.",
		},
	},
};

const de: typeof en = {
	title: "Dokumentation: Pairlist nutzen, hosten, pflegen | Pairlist",
	description:
		"Pairlist-Dokumentation: Anleitung für Browser und Android, Server-Einstellungen, Backups und Updates sowie Hilfe bei häufigen Problemen.",
	h1: "Dokumentation",
	lead: "So nutzt du Pairlist, betreibst einen Server und löst Probleme.",
	chapters: "Auf dieser Seite",
	improve: "Diese Seite auf GitHub verbessern",
	outdated: "Diese Übersetzung ist älter als die englische Fassung.",
	original: "Auf Englisch lesen",
	developers: "Für Entwickler",
	code: {
		architecture: ["Architektur", "Ein Überblick über die Codestruktur."],
		offline: ["Offline-Modus", "So werden Änderungen nach einer Unterbrechung synchronisiert."],
		android: ["Android-App", "Bauen, testen und veröffentlichen."],
		contributing: ["Mitmachen", "Entwicklungsumgebung einrichten und Tests ausführen."],
	},
	pages: {
		"user-guide": {
			name: "Anleitung",
			title: "Aufgaben, Teilen, Erinnerungen, Spracheingabe | Pairlist",
			description: "So nutzt du Pairlist im Browser und auf Android: Schnelleingabe, Teilen, Wiederholungen, Erinnerungen, Spracheingabe, Backups und Todoist-Import.",
		},
		configuration: {
			name: "Konfiguration",
			title: "Konfiguration: Docker, nginx, Cloudflare | Pairlist",
			description: "Alle Einstellungen eines Pairlist-Servers und wie du ihn betreibst: Docker Compose mit Caddy, hinter nginx, ohne Docker oder auf Cloudflare Workers.",
		},
		operations: {
			name: "Betrieb",
			title: "Betrieb: Deployment, Backup, Restore, Update | Pairlist",
			description: "Serverbetrieb Schritt für Schritt: Deployment-Skripte, nginx, tägliche Backups, Wiederherstellung in einem neuen Projekt und Betrieb auf Cloudflare.",
		},
		troubleshooting: {
			name: "Fehlerbehebung",
			title: "Fehlerbehebung für den eigenen Pairlist-Server | Pairlist",
			description: "Hilfe bei häufigen Problemen mit Pairlist: belegte Ports, Zertifikate, Anmeldung, ausbleibende Erinnerungen und Fehler bei Cloudflare Workers.",
		},
	},
};

const fr: typeof en = {
	title: "Documentation : usage, hébergement, maintenance | Pairlist",
	description:
		"La documentation de Pairlist : guide pour le navigateur et Android, réglages du serveur, sauvegardes, mises à jour et solutions aux problèmes courants.",
	h1: "Documentation",
	lead: "Utiliser Pairlist, faire tourner un serveur et se dépanner.",
	chapters: "Sur cette page",
	improve: "Améliorer cette page sur GitHub",
	outdated: "Cette traduction est plus ancienne que la version anglaise.",
	original: "Lire en anglais",
	developers: "Pour les développeurs",
	code: {
		architecture: ["Architecture", "Un plan du code."],
		offline: ["Mode hors ligne", "Comment les changements se synchronisent après une coupure."],
		android: ["Application Android", "La compiler, la tester et la publier."],
		contributing: ["Contribuer", "Environnement de développement et tests."],
	},
	pages: {
		"user-guide": {
			name: "Guide d’utilisation",
			title: "Guide : tâches, partage, rappels, saisie vocale | Pairlist",
			description: "Utiliser Pairlist dans le navigateur et sur Android : saisie rapide, partage, tâches récurrentes, rappels, saisie vocale, sauvegardes et import Todoist.",
		},
		configuration: {
			name: "Configuration",
			title: "Configuration : Docker, nginx et Cloudflare | Pairlist",
			description: "Réglages et modes de déploiement d’un serveur Pairlist : Docker Compose avec Caddy, derrière nginx, sans Docker ou sur Cloudflare Workers.",
		},
		operations: {
			name: "Exploitation",
			title: "Déployer, sauvegarder, restaurer, mettre à jour | Pairlist",
			description: "Pairlist pas à pas : scripts de déploiement, nginx, sauvegardes quotidiennes, restauration dans un nouveau projet et exploitation sur Cloudflare.",
		},
		troubleshooting: {
			name: "Dépannage",
			title: "Dépanner un serveur Pairlist auto-hébergé | Pairlist",
			description: "Les problèmes courants de Pairlist et leurs solutions : ports occupés, certificats, connexion, rappels qui n’arrivent pas, erreurs Cloudflare Workers.",
		},
	},
};

const es: typeof en = {
	title: "Documentación: usar, alojar y mantener Pairlist | Pairlist",
	description:
		"Documentación de Pairlist: guía para navegador y Android, ajustes del servidor, copias de seguridad, actualizaciones y soluciones a problemas comunes.",
	h1: "Documentación",
	lead: "Cómo usar Pairlist, mantener un servidor y salir de apuros.",
	chapters: "En esta página",
	improve: "Mejorar esta página en GitHub",
	outdated: "Esta traducción es anterior a la versión en inglés.",
	original: "Leer en inglés",
	developers: "Para desarrolladores",
	code: {
		architecture: ["Arquitectura", "Un mapa del código."],
		offline: ["Modo sin conexión", "Cómo se sincronizan los cambios tras un corte."],
		android: ["App para Android", "Cómo compilarla, probarla y publicarla."],
		contributing: ["Cómo contribuir", "Entorno de desarrollo y pruebas."],
	},
	pages: {
		"user-guide": {
			name: "Guía de uso",
			title: "Guía: tareas, uso compartido, recordatorios y voz | Pairlist",
			description: "Pairlist en la web y Android: entrada rápida, listas compartidas, tareas recurrentes, recordatorios, voz, copias de seguridad e importación desde Todoist.",
		},
		configuration: {
			name: "Configuración",
			title: "Configuración: Docker, nginx y Cloudflare | Pairlist",
			description: "Todos los ajustes de un servidor Pairlist y cómo ejecutarlo: Docker Compose con Caddy, detrás de nginx, sin Docker o en Cloudflare Workers.",
		},
		operations: {
			name: "Operaciones",
			title: "Despliegue, copias, restauración y actualización | Pairlist",
			description: "Procedimientos paso a paso para un servidor Pairlist: scripts de despliegue, nginx, copias diarias, recuperación en un proyecto nuevo y Cloudflare.",
		},
		troubleshooting: {
			name: "Solución de problemas",
			title: "Solucionar problemas de un servidor Pairlist | Pairlist",
			description: "Soluciones a problemas comunes de Pairlist: puertos ocupados, certificados, inicio de sesión, recordatorios que no llegan y errores en Cloudflare Workers.",
		},
	},
};

const it: typeof en = {
	title: "Documentazione: uso, hosting e gestione | Pairlist",
	description:
		"La documentazione di Pairlist: guida all’uso per browser e Android, impostazioni del server, backup e aggiornamenti e soluzioni ai problemi comuni.",
	h1: "Documentazione",
	lead: "Come usare Pairlist, gestire un server e risolvere i problemi.",
	chapters: "In questa pagina",
	improve: "Migliora questa pagina su GitHub",
	outdated: "Questa traduzione è meno aggiornata della versione inglese.",
	original: "Leggi la versione inglese",
	developers: "Per chi sviluppa",
	code: {
		architecture: ["Architettura", "Una mappa del codice."],
		offline: ["Modalità offline", "Come si sincronizzano le modifiche dopo un’interruzione."],
		android: ["App Android", "Compilazione, test e rilascio."],
		contributing: ["Contribuire", "Ambiente di sviluppo e test."],
	},
	pages: {
		"user-guide": {
			name: "Guida all’uso",
			title: "Guida: attività, condivisione, promemoria, voce | Pairlist",
			description: "Come usare Pairlist nel browser e su Android: inserimento rapido, condivisione, ricorrenze, promemoria, input vocale, backup e importazione da Todoist.",
		},
		configuration: {
			name: "Configurazione",
			title: "Configurazione: Docker, nginx e Cloudflare | Pairlist",
			description: "Tutte le impostazioni di un server Pairlist e i modi per usarlo: Docker Compose con Caddy, dietro nginx, senza Docker o su Cloudflare Workers.",
		},
		operations: {
			name: "Gestione",
			title: "Gestione: deploy, backup, ripristino, update | Pairlist",
			description: "Procedure passo per passo per un server Pairlist: script di deploy, nginx, backup giornalieri, ripristino in un nuovo progetto e gestione su Cloudflare.",
		},
		troubleshooting: {
			name: "Risoluzione dei problemi",
			title: "Problemi di un server Pairlist self-hosted | Pairlist",
			description: "Soluzioni ai problemi comuni con Pairlist: porte occupate, certificati, accesso, promemoria che non arrivano ed errori su Cloudflare Workers.",
		},
	},
};

const nl: typeof en = {
	title: "Documentatie: Pairlist gebruiken, hosten, beheren | Pairlist",
	description:
		"De documentatie van Pairlist: handleiding voor browser en Android, serverinstellingen, back-ups en updates, en oplossingen voor veelvoorkomende problemen.",
	h1: "Documentatie",
	lead: "Zo gebruik je Pairlist, draai je een server en los je problemen op.",
	chapters: "Op deze pagina",
	improve: "Verbeter deze pagina op GitHub",
	outdated: "Deze vertaling is ouder dan de Engelse versie.",
	original: "Lees de Engelse versie",
	developers: "Voor ontwikkelaars",
	code: {
		architecture: ["Architectuur", "Een overzicht van de code."],
		offline: ["Offlinemodus", "Zo worden wijzigingen na een onderbreking gesynchroniseerd."],
		android: ["Android-app", "Bouwen, testen en uitbrengen."],
		contributing: ["Meewerken", "Ontwikkelomgeving en tests."],
	},
	pages: {
		"user-guide": {
			name: "Handleiding",
			title: "Handleiding: taken, delen, herinneringen, spraak | Pairlist",
			description: "Zo gebruik je Pairlist in de browser en op Android: snelle invoer, delen, terugkerende taken, herinneringen, spraakinvoer, back-ups en Todoist-import.",
		},
		configuration: {
			name: "Configuratie",
			title: "Configuratie: Docker, nginx en Cloudflare | Pairlist",
			description: "Alle instellingen van een Pairlist-server en de manieren om hem te draaien: Docker Compose met Caddy, achter nginx, zonder Docker of op Cloudflare Workers.",
		},
		operations: {
			name: "Beheer",
			title: "Beheer: uitrollen, back-up, herstel, updates | Pairlist",
			description: "Stappenplannen voor een Pairlist-server: deployscripts, nginx, dagelijkse back-ups, herstel in een nieuw project en beheer op Cloudflare.",
		},
		troubleshooting: {
			name: "Problemen oplossen",
			title: "Problemen met je eigen Pairlist-server oplossen | Pairlist",
			description: "Oplossingen voor bekende problemen met Pairlist: bezette poorten, certificaten, inloggen, herinneringen die uitblijven en fouten op Cloudflare Workers.",
		},
	},
};

export default { en, de, fr, es, it, nl };
