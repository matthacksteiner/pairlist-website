<!-- 2b4cd8aa2cf6 -->

# Anleitung

So benutzt du Pairlist im Browser und auf Android. Wie du den Server betreibst, steht in der [README](../README.md).

## Funktionen {#features}

**Aufgaben und Projekte**

- Auf Android ist das Eingabefenster für eine neue Aufgabe zunächst klein. Zieh es nach oben, dann hast du in einer großen Ansicht Platz für einen langen Titel, die Beschreibung und Unteraufgaben. Zieh es nach unten, um es wieder zu verkleinern oder zu schließen.
- Nachdem du eine Aufgabe hinzugefügt hast, scrollt die Liste zu ihr, falls sie nicht schon zu sehen ist.
- Wiederkehrende Aufgaben bleiben auch über die Zeitumstellung hinweg am ursprünglichen Tag verankert. Die Schnelleingabe versteht Englisch und die Sprache der Oberfläche (Deutsch, Französisch, Spanisch, Italienisch oder Niederländisch).
- Spracheingabe: Sprich mehrere Aufgaben auf einmal, prüf sie und füg alle hinzu, sobald ein Sprachdienst eingerichtet ist.
- Unteraufgaben in beliebiger Tiefe, die zusammen mit ihrer übergeordneten Aufgabe erledigt, wiederholt und gelöscht werden.
- Unterprojekte über vier Ebenen: Du kannst sie einklappen, auf der Seite **Projekte** suchen und verwalten und an eine andere Stelle oder in ein anderes Projekt ziehen.
- Kommentare und Dateianhänge an jeder Aufgabe (Dateien bis je 5 MiB, in SQLite gespeichert). In einem geteilten Projekt sehen die Mitglieder sie ebenfalls.
- Bilder aus der Zwischenablage kannst du in neue und bestehende Aufgaben einfügen.
- Import aus Todoist (Backup-ZIP oder Projekt-CSVs).

**Ansichten und Oberfläche**

- Tipp auf den Kreis einer Aufgabe, um sie zu erledigen. Der Kreis füllt sich, der Titel wird durchgestrichen, dann verschwindet die Aufgabe aus der Liste. Unten erscheint die Meldung **Erledigt**, und mit **Rückgängig** holst du die Aufgabe zurück. Im Browser bleibt die Meldung stehen, solange der Mauszeiger oder der Tastaturfokus auf ihr ist. Wiederkehrende Aufgaben zeigen stattdessen ihren nächsten Termin; im Browser bietet auch diese Meldung **Rückgängig** an.
- Kalenderansicht, Filter, Favoriten bei Projekten, Sortieren per Ziehen und ein Verlauf, nach Tagen gruppiert, mit Filtern für Projekt, Person, Art und Datum.
- Ein Projektmenü hinter den drei Punkten oben in einem geöffneten Projekt: bearbeiten, als Favorit markieren, Abschnitt hinzufügen, teilen, Link kopieren, erledigte Aufgaben oder Verlauf anzeigen, löschen. Auch im Eingang und unter Heute kannst du über dieses Menü erledigte Aufgaben und den Verlauf anzeigen. Unter Heute siehst du jeweils nur die Einträge des Tages. Im Browser öffnest du das Menü auch über die drei Punkte neben jedem Projekt in der Seitenleiste oder per Rechtsklick auf das Projekt. Dort kannst du damit ein Projekt darüber oder darunter hinzufügen.
- Ein Menü an jeder Aufgabe mit Datum, Priorität, Erinnerung, Verschieben, Duplizieren, Kopieren und Löschen: Öffne es mit einem Rechtsklick, über die drei Punkte oder mit der Taste `.`. Hast du mehrere Aufgaben ausgewählt, gelten die Änderungen für alle. Auf Android öffnet sich die Aufgabe beim Antippen in einem Fenster, das von unten eingeblendet wird. Das Menü findest du hinter den drei Punkten. Tipp im Fenster auf den Titel oder die Beschreibung, um sie direkt dort zu ändern; gespeichert wird, wenn du das Feld verlässt oder das Fenster schließt. Verschiebst du eine Aufgabe in ein anderes Projekt, ziehen ihre Unteraufgaben mit. Eine Unteraufgabe, deren zugewiesene Person im neuen Projekt nicht dabei ist, ist danach niemandem zugewiesen. Vor dem Verschieben kommt keine Rückfrage; die Meldung danach bietet **Rückgängig** an. Um auf Android mehrere Aufgaben auf einmal zu ändern, wähl im Menü oben in einer Liste **Aufgaben auswählen**, tipp die Aufgaben an und nimm unten **Erledigen**, **Datum**, **Verschieben** oder **Löschen**. Die ersten drei bieten **Rückgängig** an; wiederkehrende Aufgaben, die zum nächsten Termin weitergerückt sind, bleiben dort.
- Im Browser hat jede Ansicht und jedes Projekt eine eigene Adresse. Zurück und Vorwärts wechseln zwischen ihnen, beim Neuladen bleibst du, wo du bist, und du kannst für eine Ansicht ein Lesezeichen setzen. Ist eine Aufgabe oder ein anderer Dialog offen, schließt Zurück zuerst diesen.
- Kurzbefehle im Browser: Drück `?` für die Übersicht oder öffne sie im Kontomenü. Sie wirken auf die fokussierte Aufgabe, sonst auf die unter dem Mauszeiger. `Z` macht die letzten Schritte rückgängig, außer dem Löschen.
- Oberfläche auf Englisch, Deutsch, Französisch, Spanisch, Italienisch und Niederländisch, umschaltbar im Kontomenü.
- Sieben Designs mit eigenen Farben und eigener Schrift (Lemon, Lime, Neon, Amethyst, Brass, Lagoon, Coral), jedes hell und dunkel. Du wählst eines im Kontomenü; es wird auf die anderen Geräte deines Kontos übertragen. Hell oder dunkel stellst du weiterhin pro Gerät ein. In der Android-App übernimmt auch das App-Icon die Farben des Designs. Es ändert sich, sobald du die App verlässt, und die App verschwindet dann aus der Liste der zuletzt verwendeten Apps; auf manchen Startbildschirmen verschwindet auch das Icon vom Startbildschirm und muss neu platziert werden.

**Erinnerungen und Synchronisierung**

- Offline-Modus im Browser mit automatischer Synchronisierung und Konflikterkennung (siehe [offline.md](offline.md)).
- Web-Push für Browser.
- Sofortiger Android-Push über einen Vordergrunddienst namens „Live“, native Alarme und zwei Startbildschirm-Widgets (eine Aufgabenliste und ein Button zum Hinzufügen).
- Erinnerungen an Orten: wenn du irgendwo ankommst oder weggehst. Die Android-App richtet sie ein und stellt sie zu; der Browser kann Orte wiederverwenden, die du schon hast.

## Konten und Einladungen {#accounts-and-invitations}

Für die Registrierung braucht es einen Einmal-Einladungscode, der 24 Stunden gilt. Die einzige Ausnahme ist das erste Konto bei Cloudflare: Solange es kein Konto gibt, zeigt die App **Pairlist einrichten** und fragt nach dem Einrichtungspasswort, dem `ADMIN_TOKEN`, den du beim Deployment gewählt hast. Einen Code erstellst du auf dem Server mit `node server/index.js invite` (mit Docker: `docker compose exec -T app node server/index.js invite`). Das erste Konto kann Codes auch in der App erstellen, im Kontomenü unter **Partner einladen**; andere Konten können das nicht. Die App zeigt den ganzen Code mit **Code kopieren**, und **Teilen** schickt ihn an eine andere App, sofern das Gerät das anbietet. Passwörter haben 10 bis 200 Zeichen.

Ein im Browser angelegtes Konto beginnt mit ein paar Aufgaben im Eingang, die das Wichtigste erklären: Aufgaben erledigen, eine ganze Aufgabe in eine Zeile schreiben und, sofern es passt, Aufgaben einsprechen, jemanden einladen und Erinnerungen einschalten. Erledige oder lösche sie, wenn du fertig bist; sie kommen nicht wieder.

Ein Zurücksetzen des Passworts per E-Mail gibt es nicht. Wer das Passwort vergessen hat, wählt auf der Anmeldeseite **Passwort vergessen?** und gibt einen Wiederherstellungscode und ein neues Passwort ein. Einen solchen Code bekommst du auf zwei Wegen:

- Eine angemeldete Person erstellt ihn im Kontomenü unter **Wiederherstellungscode**. Dafür wird das Passwort abgefragt, der Code gilt ein Jahr, und ein neuer Code ersetzt den alten. **Code kopieren** legt ihn in die Zwischenablage; bewahr ihn in einem Passwortmanager auf.
- Die Person, die den Server betreibt, stellt dort einen mit `node server/index.js recover USERNAME` aus. Er gilt 15 Minuten.

Beim Zurücksetzen wird das Konto überall abgemeldet.

## Teilen und Projekte {#sharing-and-projects}

Jedes Projekt hat eine Person als Eigentümer und beliebig viele Mitglieder. Leg ein Projekt mit **Neu** neben „Projekte“ an. Öffne es, wähl **Teilen** und gib die genauen Benutzernamen der Personen ein, mit denen du es teilen willst, durch Kommas getrennt. Alle genannten brauchen ein Konto auf deinem Server (siehe oben). Unter dem Feld schlägt Pairlist Personen aus deinen anderen Projekten vor, die zu deiner Eingabe passen; tipp auf einen Namen, um ihn hinzuzufügen.

- Jedes Mitglied kann Aufgaben hinzufügen, bearbeiten, erledigen, verschieben und löschen, kommentieren, Dateien anhängen und Abschnitte hinzufügen.
- Nur der Eigentümer benennt das Projekt um, löscht es und ändert die Mitgliederliste. Unter **Verwalten** entziehst du den Zugriff, indem du einen Namen entfernst. Ein entferntes Mitglied verliert den Zugriff sofort. Eine Aufgabe, die es gerade offen hat, schließt sich bei seiner nächsten Synchronisierung, und ihm zugewiesene Aufgaben sind danach niemandem zugewiesen.
- Weise eine Aufgabe dem Eigentümer oder einem Mitglied zu. **Beide** (bei zwei Personen) oder **Alle** (bei mehr) heißt: niemand Bestimmtes.
- **Benachrichtigungen** (die Glocke) listet Aufgaben, die dir jemand anderes zugewiesen hat, und Aufgaben, die jemand anderes erledigt hat und die du erstellt hast oder die dir zugewiesen sind. Jede davon kommt auch als Benachrichtigung auf Geräten an, auf denen Erinnerungen aktiviert sind. Wird die Aufgabe wieder geöffnet, verschwindet der Hinweis, dass sie erledigt wurde, und **Als gelesen markieren** leert die Liste. Unteraufgaben, die mit ihrer übergeordneten Aufgabe erledigt wurden, zählen ebenfalls als erledigt.
- Der Eingang ist privat. Verschiebst du eine Aufgabe in deinen Eingang, verschwindet sie mit ihren Unteraufgaben aus der geteilten Liste.
- Der Verlauf gehört zum Projekt. Neue Mitglieder sehen deshalb auch Einträge aus der Zeit vor ihrem Beitritt, bis zu 180 Tage zurück. Dazu gehören die Titel von Aufgaben, die du gelöscht oder aus dem Projekt verschoben hast.

Ältere Versionen der Android-App ohne Unterstützung für mehrere Mitglieder zeigen nur das erste Mitglied an. Die Mitgliederliste kannst du dort nur bei Projekten mit höchstens einem Mitglied ändern. Aktualisiere die App, um mehrere Mitglieder zu verwalten.

Für ein Unterprojekt wählst du im Projektdialog ein **Hauptprojekt**. Im Browser ziehst du ein Projekt in der Seitenleiste oder auf der Seite **Projekte** (klick auf die Überschrift über der Liste). In der Android-App öffnest du **Listen → Projekte verwalten** und ziehst am Griff. Eine seitliche Bewegung ändert die Ebene. Jede Person ordnet die Projekte für sich an, ein geteiltes Projekt kann also bei jedem Mitglied an einer anderen Stelle stehen. Löschst du ein Projekt, rücken seine Unterprojekte eine Ebene nach oben.

## Schnelleingabe {#quick-input}

Schreib ein Datum, ein Projekt oder eine Priorität in den Titel der Aufgabe, und Pairlist übernimmt die Angabe für dich. Die Eingabe versteht immer Englisch und dazu die Sprache der Oberfläche: Deutsch bei deutscher oder englischer Oberfläche, sonst Französisch, Spanisch, Italienisch oder Niederländisch. **Als reinen Titel übernehmen** lässt den Wortlaut unverändert.

- `morgen 8 Uhr Tee kochen p1 #Zuhause /Küche @früh`
- `jeden Montag um 9 Uhr Notizen durchgehen p3 @Arbeit`
- `jeden letzten Freitag im Monat Abrechnung` wiederholt sich am letzten Freitag jedes Monats.
- `alle 3 Tage Pflanzen gießen` behält den geplanten Rhythmus.
- `jeden! 3 Tage Pflanzen gießen` zählt ab dem Tag, an dem du die Aufgabe erledigst.
- `jeden Werktag um 7:30 Uhr Tasche packen` gilt Montag bis Freitag, ohne Feiertagskalender.
- `in 3 Monaten Zahnarzt`, `in zwei Wochen`, `Ende des Monats`, `nächstes Wochenende` und `übermorgen Abend` zählen ab heute.
- `jeden 3. Montag und letzten Werktag bis 31. Dez Bericht` wiederholt sich an den genannten Tagen. Das Enddatum selbst zählt noch mit.
- `alle 2 Stunden Wasser trinken`, `jeden Mo, Mi um 17 Uhr Sport` und `jeden 15. und letzten Tag im Monat Miete` funktionieren ebenfalls.
- `no date` oder `kein Datum` entfernt das Datum.
- Bei französischer Oberfläche `demain 9h Appeler Marie` oder `tous les lundis Réunion`, bei spanischer `pasado mañana por la tarde Dentista` oder `cada 2 semanas Riego`, bei italienischer `domani alle 15 Chiamare Luca` oder `ogni venerdì Spesa`, bei niederländischer `morgenochtend Bakker` oder `om de week Planten`.

Erkannte Teile werden beim Tippen hervorgehoben. Nach `#`, `/` und `@` erscheint eine Liste mit Projekten, Abschnitten oder Etiketten. Tipp auf einen Eintrag oder wähl ihn mit den Pfeiltasten und Enter. `#Inbox` (oder der Name des Eingangs in der Sprache der Oberfläche) legt die Aufgabe in den Eingang.

Die Erkennung folgt festen Regeln. Daten wie 31.12.2027 und 2027-12-31 funktionieren ebenfalls. Sie versteht gängige Datumsangaben in diesen Sprachen, aber keine Zeitspannen wie `for 45 min` und keine relativen Erinnerungen wie `!30 min before`. Eine alleinstehende Zahl wie `3.` oder `24.12` gilt nur am Ende des Titels oder nach einem Wort wie `am` oder `on` als Datum. Eine erkannte Uhrzeit setzt eine Erinnerung. Ein bestehendes Projekt wählst du mit `#`, einen bestehenden Abschnitt dieses Projekts mit `/`. Neue Abschnitte legst du über das Feld **Abschnitt** an. Unbekannte Teile wie `#123` oder `/milk` bleiben im Titel. Die Suche findet `@labels`. `p1` ist die höchste Priorität, `p4` die niedrigste.

Eine geöffnete Aufgabe und die Listen zeigen die Felder mit denselben Zeichen, die du tippst: `#Home`, `/Kitchen`, `p1`, `@early`, `!08:00` für eine Erinnerung und `+Anna` für die Person, der die Aufgabe zugewiesen ist. Klick oder tipp in der geöffneten Aufgabe auf eines davon, um es zu ändern; im Browser bearbeitest du Projekt, Abschnitt und Etiketten direkt an Ort und Stelle. Auch der Ring um den Kreis einer Aufgabe zeigt die Priorität: Er nimmt ihre Farbe an und wird bei `p2` und `p1` dicker. Wo du eine Priorität wählst, zeigen drei Balken die Stufe, bei `p1` alle gefüllt und bei `p4` keiner.

## Spracheingabe {#voice-input}

Sprich frei, zum Beispiel „morgen um 9 den Zahnarzt anrufen, am Freitag die Miete zahlen, das ist dringend, und Milch für zu Hause kaufen“, und Pairlist macht daraus einzelne Aufgaben mit Datum, Priorität und Projekt.

- Tipp beim Hinzufügen einer Aufgabe auf das Mikrofon neben dem Speichern-Button oder halte auf dem Handy den Plus-Button gedrückt. Im Browser startet auch `Shift+Q` die Aufnahme; in der Android-App halte das App-Icon gedrückt und wähl **Aufgaben sprechen**. Erlaube den Zugriff auf das Mikrofon, wenn du gefragt wirst.
- Sprich und wähl dann **Fertig** oder drück `Enter`. `Escape` verwirft die Aufnahme. Nach 5 Minuten stoppt eine Aufnahme von selbst. In der Android-App füllt die Aufnahme den Bildschirm und zeigt ein Beispiel dafür, was du sagen kannst; der Pfeil-Button ist **Fertig**, das Kreuz verwirft die Aufnahme. Hast du sie durch Gedrückthalten des Plus-Buttons gestartet, kannst du den Button beim Sprechen weiter gedrückt halten: Loslassen sendet die Aufnahme, und wenn du den Finger vom Button wegschiebst, wird sie verworfen. Lässt du innerhalb einer Sekunde nach Beginn der Aufnahme los, bleibt sie offen, und du beendest sie mit den Buttons.
- **Aufgaben prüfen** zeigt eine Zeile pro Aufgabe, geschrieben als [Schnelleingabe](#quick-input), die erkannten Teile sind hervorgehoben. Ändere eine Zeile durch Tippen, entferne eine mit dem Kreuz und sieh unter **Transkript** nach, was verstanden wurde. **3 Aufgaben hinzufügen** fügt alle hinzu. Vorher wird nichts gespeichert. Wurde keine Aufgabe erkannt, sondern zum Beispiel nur ein Datum, weist die Prüfansicht darauf hin und zeigt das Transkript; versuch es noch einmal und sag, was zu tun ist.
- Die Aufgaben landen im geöffneten Projekt, wenn du kein anderes nennst. Namen von Projekten, Abschnitten, Personen und Etiketten zählen nur, wenn es sie schon gibt. In geteilten Projekten kannst du Aufgaben Personen zuweisen.

Im lokalen Modus auf Android öffnest du **Listen → Einstellungen → Spracheingabe**. Gib die HTTPS-Adresse eines OpenAI-kompatiblen Sprachdienstes, deinen API-Schlüssel und ein Aufgabenmodell ein. Ergänze ein Transkriptionsmodell, wenn das Aufgabenmodell Text als Eingabe braucht. Das Mikrofon erscheint, sobald Adresse, Schlüssel und Aufgabenmodell gespeichert sind. Pairlist schickt die Aufnahmen über das Netz direkt an diesen Dienst. Der Schlüssel wird auf dem Gerät gespeichert. Gib ihn neu ein, nachdem du lokale Daten wiederhergestellt oder importiert hast.

Nutzt du einen Pairlist-Server, richtet das erste Konto den Sprachdienst im Kontomenü unter **Spracheingabe** ein. Dein Pairlist-Server leitet die Aufnahmen an den Dienst weiter. Andere Konten sehen **Spracheingabe** in ihren Einstellungen als Statuszeile. Sie zeigt, ob der Sprachdienst auf dem Server eingerichtet ist, ändern können sie das aber nicht. Siehe [Server-Konfiguration](configuration.md#voice-input).

## Wiederkehrende Aufgaben und Unteraufgaben {#recurring-tasks-and-subtasks}

Erledigst du eine wiederkehrende Aufgabe, bleibt der erledigte Termin im Verlauf, und der nächste in der Zukunft wird berechnet. Verpasste Termine werden übersprungen. Eine Wiederholung endet, wenn du **Keine** wählst, oder nach dem Enddatum, das du unter **Endet** festlegst.

Auf Android kannst du die Unteraufgaben gleich zu einer neuen Aufgabe eintippen: Zieh das Eingabefenster für die neue Aufgabe nach oben oder tipp auf seinen Griff und wähl **Unteraufgabe hinzufügen**. Jede Zeile versteht Daten, Prioritäten und Etiketten wie ein Titel.

Mit **Unteraufgabe hinzufügen** in einer geöffneten Aufgabe unterteilst du sie in beliebiger Tiefe; du tippst eine nach der anderen ein und hakst sie direkt dort ab. Unteraufgaben übernehmen Projekt und Abschnitt. Um eine bestehende Aufgabe zur Unteraufgabe zu machen, rück sie in der Liste ein oder wähl in der geöffneten Aufgabe ihre **Übergeordnete Aufgabe**. Listen zeigen, wie viele Unteraufgaben erledigt sind, und können sie einklappen. Erledigst du eine Aufgabe, werden auch ihre offenen Unteraufgaben erledigt, und **Rückgängig** in der Meldung öffnet genau diese wieder. Rückt eine wiederkehrende Aufgabe weiter, sind ihre Unteraufgaben wieder offen, und ihre Termine verschieben sich um dieselbe Anzahl von Tagen. Unteraufgaben mit eigener Wiederholung behalten ihren Rhythmus. Löschst du eine Aufgabe, werden auch ihre Unteraufgaben gelöscht.

## Erinnerungen im Browser {#reminders-in-the-browser}

Das Fälligkeitsdatum bestimmt, was unter Heute und Demnächst erscheint. Für eine einmalige Benachrichtigung stellst du **Erinnerung am** separat ein. In einem geteilten Projekt bekommen alle die Erinnerungen für Aufgaben ohne Zuweisung. Bei zugewiesenen Aufgaben gehen sie an die zuständige Person. Zuweisungen und Erledigungen durch andere kommen ebenfalls als Benachrichtigung an (siehe [Teilen und Projekte](#sharing-and-projects)). Die Zeitpunkte von Erinnerungen folgen der Zeitzone des Geräts. Fälligkeitsdaten sind Kalendertage.

Öffne auf jedem Gerät dein Konto, wähl **Benachrichtigungen aktivieren** und erlaube dann Benachrichtigungen.

- Web-Push braucht HTTPS (oder localhost) und einen unterstützten Browser mit erteilter Berechtigung. Pairlist akzeptiert nur die Push-Dienste von Chrome, Firefox, Safari und Edge.
- Der Server prüft alle zehn Sekunden auf fällige Erinnerungen und versucht die Zustellung einmal. Die Zustellung hängt vom Push-Anbieter des Browsers ab, Erinnerungen sind also ohne Garantie. Erinnerungen, die während einer Unterbrechung ausgefallen sind, werden nicht nachgeholt.
- Pairlist prüft ein aktiviertes Abonnement, wenn du dich anmeldest, die App öffnest oder zur Seite zurückkehrst, sowie nach einem Verbindungsabbruch. Fehlt die Berechtigung, zeigt die App einen Hinweis; erlaube Benachrichtigungen in den Browsereinstellungen und tipp auf den Hinweis. Beim Abmelden wird die lokale Aktivierung entfernt.

## Neue Versionen im Browser {#new-versions-in-the-browser}

Pairlist sagt dir, wenn sich etwas geändert hat. **✕** blendet den Hinweis aus.

- **Neue Version von Pairlist: neu laden** erscheint in einem offenen Tab über deiner Liste, nachdem der Server aktualisiert wurde. Tipp darauf, um die neue Version zu laden. Noch nicht gesendete Änderungen bleiben erhalten.
- **Neu in Pairlist** erscheint nach einem Update einmal pro Browser über deiner Liste. Tipp darauf, um zu lesen, was neu ist. **Was ist neu** im Kontomenü listet alles noch einmal auf.
- **Server aktualisieren** erscheint unten in der Seitenleiste, wenn es eine neuere Version für den Server gibt, und zwar nur beim ersten Konto, also bei der Person, die ihn betreibt. Klick darauf, um zu lesen, was neu ist, und die Befehle für das Update zu kopieren. Aktualisiert wird erst, wenn du sie ausführst. Blendest du den Hinweis aus, bleibt er weg, bis eine spätere Version mehr zu bieten hat. Der Eintrag im Kontomenü bleibt. Handys haben keine Seitenleiste und zeigen nur diesen Eintrag.

Eine Version mit nur kleinen Korrekturen zeigt keinen Hinweis.

## Android-App {#android-app}

Die native App braucht Android 8 oder neuer. Beim ersten Start zeigt eine kurze Einführung die wichtigsten Funktionen: eine ganze Aufgabe in eine Zeile schreiben, Aufgaben einsprechen, Teilen und Erinnerungen. Wisch durch die Einführung oder tipp auf **Überspringen**. Dann fragt die App, wie du Pairlist nutzen willst: **Nur auf diesem Handy** oder **Mit meinem Server**. Mit Server gibst du seine Adresse ein; **Überspringen, nur auf diesem Handy nutzen** startet ohne Server, und **So richtest du einen ein** zeigt dir die Möglichkeiten, einen Server zu betreiben. Mit Server meldest du dich danach an oder erstellst dein Konto. Um die Einführung noch einmal zu sehen, öffne **Listen**, tipp auf **Einstellungen** (mit Server auf deinen Benutzernamen) und wähl **Einführung zeigen**. Lade die App von der [Release-Seite](https://github.com/matthacksteiner/pairlist/releases) herunter oder baue sie selbst, wie in [android.md](android.md) beschrieben.

Teile einen Link oder Text aus einer anderen App und wähl **Pairlist**: Über dieser App öffnet sich das Eingabefenster für eine neue Aufgabe mit dem bereits eingefügten Text. Ein Seitentitel wird zum Aufgabennamen und der Link zur Beschreibung. **Als reinen Titel übernehmen** ist dabei angehakt, damit Wörter im geteilten Text weder Datum noch Projekt oder Etiketten setzen; entfern den Haken, damit sie ausgelesen werden. Die Aufgabe landet im Eingang, wenn du vor dem Speichern kein anderes Projekt wählst. Nach dem Speichern oder Schließen bist du wieder in der App, aus der du geteilt hast.

### Die Android-App aktualisieren {#updating-the-android-app}

Bringt eine neue Version etwas Neues für dich, steht über deiner Liste **Neue Version verfügbar**. Tipp auf **Ansehen**, um zu lesen, was neu ist, und auf **Aktualisieren**, um sie zu installieren. Erst wenn du auf **Aktualisieren** tippst, wird die neue Version installiert. Beim ersten Mal bittet Android dich, Pairlist das Installieren von Apps zu erlauben: Tipp auf **Einstellungen öffnen**, erlaube es und komm zurück. Je nach Android-Version und Handy fragt das System noch einmal nach. Pairlist schließt sich für das Update; öffne es danach wieder. Deine Aufgaben, noch nicht gesendete Änderungen und Einstellungen bleiben erhalten.

- **✕** und **Später** blenden die Zeile aus, bis eine spätere Version mehr zu bieten hat. **Update verfügbar** unter **Listen → Einstellungen** (mit Server dein Benutzername) bleibt, auch bei Versionen mit nur kleinen Korrekturen.
- Braucht die neue Version einen neueren Server als deinen, sagt die App das, statt **Aktualisieren** anzubieten. Aktualisiere zuerst den Server.
- **Was ist neu** an derselben Stelle listet die Änderungen deiner installierten Version.
- Die App fragt höchstens einmal am Tag bei GitHub nach, wenn du sie öffnest. Schalte **Nach Updates suchen** aus, wenn du das nicht willst oder eine andere App wie Obtainium Pairlist aktuell hält.

Das funktioniert mit den Versionen von der [Release-Seite](https://github.com/matthacksteiner/pairlist/releases). Eine Version, die du selbst gebaut oder signiert hast, sucht nicht nach Updates. Versionen, die älter als diese Funktion sind, brauchen noch einmal ein Update von Hand.

### Die App ohne Server nutzen {#using-the-app-without-a-server}

**Nur auf diesem Handy** öffnet deinen Eingang ohne Konto. Aufgaben, Projekte, Erinnerungen, Kommentare und Anhänge werden auf deinem Handy gespeichert. Wiederkehrende Aufgaben, Kalender, Filter, Verlauf, Widgets und der Todoist-Import funktionieren auch in diesem Modus. Beim Öffnen der lokalen Datenbank werden Einträge aus dem Verlauf entfernt, die älter als 180 Tage sind.

Teilen, das Zuweisen von Aufgaben, der Filter **Zugewiesen an**, Einladungen, die Synchronisierung zwischen Geräten und Live-Benachrichtigungen brauchen einen Server. Zum Wechseln öffnest du **Listen → Einstellungen → Mit Server verbinden**. Deine lokalen Aufgaben bleiben beim Verbinden auf deinem Handy. Um zu ihnen zurückzukehren, wähl unter **Server wechseln** die Option **Nur auf diesem Handy**.

### Lokale Daten sichern und wiederherstellen {#backing-up-and-restoring-local-data}

Ist das Android-Backup auf deinem Handy eingeschaltet, kann Android die lokale Pairlist-Datenbank in deinem Google-Konto sichern und bei einer Geräteübertragung mitnehmen. Nach der Wiederherstellung auf einem neuen Handy wählst du **Nur auf diesem Handy**, um die wiederhergestellten Aufgaben zu öffnen. Das automatische Cloud-Backup ist auf 25 MiB begrenzt. Überschreitet deine Datenbank diese Grenze, zeigt Pairlist in den Einstellungen einen Hinweis.

Um selbst eine Kopie zu speichern, öffne **Listen → Einstellungen → Daten exportieren** und wähl, wo Android die Datei `pairlist-YYYY-MM-DD.pairlist` speichern soll. Sie enthält deine lokalen Daten samt Anhängen. Bewahr die Datei an einem privaten Ort auf.

Um eine Datei wiederherzustellen, wähl **Nur auf diesem Handy** und öffne dann **Listen → Einstellungen → Daten importieren**. Wähl die Datei aus und bestätige, dass die aktuellen lokalen Daten ersetzt werden sollen. Braucht die Datei eine neuere Version von Pairlist, aktualisiere die App, bevor du es erneut versuchst. Kann Pairlist deine lokale Datenbank nicht öffnen, zeigt es den Fehler an und behält die Datenbankdatei. Wähl unter dem Fehler **Daten importieren**, um einen gespeicherten Export wiederherzustellen.

### Die App mit Server nutzen {#using-the-app-with-a-server}

Gib die vollständige HTTPS-Adresse des Servers ohne Pfad ein, zum Beispiel `https://tasks.example.org`. Über **Server wechseln** auf der Anmeldeseite oder unter deinem Benutzernamen wechselst du den Server. Konten auf verschiedenen Servern sind getrennt.

**Bevor du von der alten WebView-App umsteigst, öffne sie online und lass alle offenen Änderungen synchronisieren.** Die neue App kann bei einem direkten Update der alten App deinen Server und deine Sitzung weiterverwenden. Nicht gesendete Änderungen aus dem Browserspeicher kann sie nicht importieren.

Solange die App offen ist, wartet sie per Long Polling auf Änderungen vom Server. Zieh oben in einer Liste nach unten, um sofort zu synchronisieren. WorkManager fordert alle 15 Minuten eine Synchronisierung im Hintergrund an. Energiesparfunktionen, Verbindung und die Zeitplanung von Android können sie verzögern. Öffne die App nach dringenden Änderungen. Ein bereits geplanter Alarm kann noch klingeln, bevor die Deaktivierung des Alarms synchronisiert wurde.

### Erinnerungen und haptisches Feedback {#reminders-and-touch-feedback}

- Android plant Alarme lokal und erneuert die Liste beim Neustart anhand des zuletzt gespeicherten Plans.
- Öffne unter **Listen** die **Einstellungen** oder tipp auf deinen Benutzernamen, wähl **Benachrichtigungen aktivieren** und erlaube Benachrichtigungen sowie, für genaue Uhrzeiten, „Wecker & Erinnerungen“. Sind Benachrichtigungen erlaubt, „Wecker & Erinnerungen“ aber nicht, heißt der Button **Pünktliche Erinnerungen erlauben**. Mit beidem klingelt eine Erinnerung wie ein Wecker: pünktlich, und solange eine geplant ist, zeigt Android das Weckersymbol in der Statusleiste und führt die nächste Erinnerung als nächsten Wecker. Eine zusammen mit dem Datum gewählte Uhrzeit setzt auch die Erinnerung.
- Eine Erinnerung zeigt die Aufgabe, ihr Projekt und wann sie fällig ist, mit drei Buttons: **Erledigen**, **Planen** (ein anderes Datum wählen, ohne die App zu öffnen) und **Schlummern**. Schlummern wirkt nur auf diesem Gerät und lässt die Aufgabe, wie sie ist. Die Dauer, von 5 Minuten bis zu einem Tag, wählst du unter **Schlummer-Pause**. Eine Erinnerung, die fällig wurde, während das Handy aus war, wird als verpasst markiert.
- Für eine Erinnerung an einem Ort öffne eine Aufgabe, tipp auf **Erinnerung** und dann auf **An einem Ort**. Android muss dafür **immer** auf deinen genauen Standort zugreifen dürfen. Außerdem muss die **Standortgenauigkeit** eingeschaltet sein. Die Google-Play-Dienste überwachen die Orte auf dem Gerät; deine Position wird nie an den Pairlist-Server geschickt. Der gewählte Ort (Name, Koordinaten, Radius) wird mit der Aufgabe gespeichert, in einem geteilten Projekt sehen ihn also die anderen Mitglieder. Die Adresssuche nutzt den Geocoder von Android, meist den von Google. Bis zu 100 Orte werden überwacht, die neuesten zuerst. Android meldet eine Ankunft unter Umständen ein paar Minuten zu spät, und Geräte ohne Google-Play-Dienste melden sie gar nicht.
- Die App vibriert kurz, wenn du eine Aufgabe erledigst, auf den Haupt-Button eines Bildschirms tippst oder zum Synchronisieren weit genug nach unten ziehst. Auch das Ergebnis der Synchronisierung und das der Spracheingabe signalisiert sie durch eine kurze Vibration. Beim Gedrückthalten des Plus-Buttons baut sich eine ansteigende Vibration auf, bis die Spracheingabe startet. All das richtet sich nach der Android-Einstellung **Haptisches Feedback**; schalte sie aus, damit die App nicht vibriert.

## Import aus Todoist {#import-from-todoist}

Öffne dein Kontomenü und wähl **Aus Todoist importieren**. Wähle ein Todoist-Backup-ZIP oder eine oder mehrere Projekt-CSVs in UTF-8. Mit Serververbindung schickt die Vorschau die Dateien an deinen eigenen Pairlist-Server, ohne das Archiv zu speichern oder Projekte anzulegen. Im lokalen Modus liest die App die Dateien auf deinem Gerät. Pro Import gelten diese Grenzen: 5 MiB Eingabedateien, 100 CSVs, 8 MiB CSV-Dateien nach dem Entpacken und 15.000 Zeilen.

- Wähle Projekte aus, prüfe die Termine und benenne Projekte mit Namenskonflikten um. Jede Auswahl wird zu einem neuen privaten Projekt, auch ein nicht leerer Todoist-Eingang. Auf Android kannst du im lokalen Modus Projekte in der Vorschau umbenennen. Die Projekte bleiben privat, und die ursprünglichen Namen der Zuständigen stehen in den Notizen der Aufgaben. Mit Serververbindung kannst du über **Projekt & Freigabe** eine Person mit einem bestehenden Pairlist-Konto hinzufügen und die Zuständigen dir selbst oder dieser Person zuordnen. Nicht zugeordnete Namen bleiben in den Notizen. Weitere Mitglieder fügst du danach mit **Teilen** hinzu.
- Abschnitte, verschachtelte Aufgaben, Beschreibungen, Prioritäten und Etiketten im Text werden unterstützt. Erkannte Daten werden übernommen. Prüfe bei jeder unterstützten Wiederholung den vorgeschlagenen nächsten Termin. Eine Uhrzeit wird zur Erinnerung, außer bei einer einmaligen Aufgabe, deren Uhrzeit schon vorbei ist. Todoist-Erinnerungen, nicht aufgelöste Zeitangaben und Aufgabenkommentare bleiben in den Notizen. Projektkommentare erscheinen in den Projekteinstellungen, bis zu 50.000 Zeichen pro Projekt. Angehängte Dateien werden nicht kopiert.
- Der Import wird entweder vollständig oder gar nicht durchgeführt. Wiederholte Importe erkennt Pairlist an der Todoist-Projekt-ID in den Dateinamen des Backups oder an Projektname und CSV-Inhalt. Im Bestätigungsdialog kannst du den gesamten Import 15 Minuten lang rückgängig machen, solange die Projekte unverändert sind.
