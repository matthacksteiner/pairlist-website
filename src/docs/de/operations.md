<!-- 0656eff6a34c -->

# Pairlist betreiben

Führe die Befehle im Hauptverzeichnis des Projekts aus. Für Docker brauchst du einen vertrauenswürdigen Linux-Host mit Bash und einem Docker Compose, das `up --wait` unterstützt. Die Docker-Beispiele verwenden das Projekt `pairlist` und den Hostnamen `tasks.example.org`. Setz deine tatsächlichen Werte ein. Lass immer nur eine Person gleichzeitig deployen.

## Schnellstart (Docker Compose mit Caddy) {#quick-start-docker-compose-with-caddy}

Du brauchst einen Host mit Docker, einen DNS-Eintrag für deinen Hostnamen, der auf ihn zeigt, und die freien Ports 80 und 443 (Caddy holt und erneuert das Zertifikat selbst).

```sh
git clone https://github.com/matthacksteiner/pairlist.git && cd pairlist
cp .env.example .env        # dann DOMAIN=tasks.example.org in .env setzen
docker compose up -d --build
docker compose ps           # app und backup werden healthy, proxy läuft
```

Ohne `DOMAIN` bricht Compose mit `required variable DOMAIN is missing a value` ab. Der Stack hat drei Dienste: `app`, `backup` (Snapshot-Schleife ohne Netzwerk) und `proxy` (Caddy). Nur Caddy veröffentlicht Ports. Die Daten liegen im benannten Volume `tasks`, die Snapshots in `backups`.

Um die App auf deinem eigenen Rechner ohne Domain und TLS auszuprobieren, verwende nicht Compose: Führe `pnpm install && pnpm dev` aus (reines HTTP auf `127.0.0.1:3847`, Daten in `./data`).

### Welche Befehle `.env` lesen {#which-commands-read-env}

- Die einfachen Befehle `docker compose up`, `ps` und `logs` im Hauptverzeichnis lesen die `.env` aus dem Projektverzeichnis.
- `ops/deploy.sh` und `ops/smoke.sh` lesen sie nicht. Sie starten Compose mit `--env-file /dev/null`, damit eine verirrte `.env` kein Produktiv-Deployment verändern kann. `DOMAIN` kommt aus den Argumenten. `BACKUP_KEEP`, `BACKUP_HOURS`, `APP_PORT` und `PROXY` kommen aus der Umgebung des Befehls, zum Beispiel `BACKUP_KEEP=30 bash ops/deploy.sh upgrade pairlist tasks.example.org`. Setz vom Standard abweichende Optionen bei jedem Deployment.
- `ops/ship.sh` (der Hook für das automatische Deployment) liest `.env` auch nicht. Es liest `/etc/pairlist-deploy.env` (siehe unten).

Alle Variablen stehen in `.env.example`. Entscheide dich für eine Art, einen Host zu betreiben, einfaches Compose oder `ops/deploy.sh`, und verwende danach denselben Projektnamen (`docker compose ls`).

## Deployment mit den Skripten {#deployment-with-the-scripts}

Bewahre eine verschlüsselte Kopie der bisherigen Daten und des bisherigen Releases außerhalb des Hosts auf. Sorge für ausreichend freien Speicherplatz, einen DNS-Eintrag, der auf den VPS zeigt, freie Ports 80 und 443 für Caddy und ausgehenden Zugriff für Zertifikate, Benachrichtigungen und den Hinweis auf neue Versionen. Verwende das vollständige Release mit ops/, public/, server/ und dem pnpm-Lockfile.

Für eine Erstinstallation führst du `bash ops/deploy.sh init pairlist tasks.example.org` aus. Init bricht ab, wenn es schon Container oder das Standard-Volume tasks gibt. Bei einer bereits laufenden Installation prüfst du mit `docker compose ls` den ursprünglichen Projektnamen und führst in einem Wartungsfenster Folgendes aus.

```sh
bash ops/deploy.sh upgrade pairlist tasks.example.org
```

Das Upgrade prüft Projekt-Volume und Domain der laufenden App, baut beide Images und erstellt dann einen geprüften Online-Snapshot, bevor es die Container ersetzt. Sorge dafür, dass während eines Upgrades niemand die App nutzt. Änderungen nach dem Snapshot lassen sich aus diesem Snapshot nicht wiederherstellen. Ein fehlgeschlagener Preflight oder ein fehlgeschlagenes Backup bricht das Upgrade ab. Scheitert nach dem Ersetzen ein Health-Check, prüfe Dienststatus und Logs, bevor du das Upgrade erneut versuchst oder eine Wiederherstellung durchführst. Braucht die Wiederherstellung ein Downgrade der Datenbank, nimm das passende vorherige Release und einen Snapshot von vor dem Upgrade.

Prüfe den Dienststatus und den öffentlichen Endpunkt getrennt. Dass Compose die Dienste als bereit meldet, sagt nichts über DNS oder Zertifikat aus.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml ps
curl --fail --silent --show-error --output /dev/null https://tasks.example.org/
```

### Härtung und Logs {#hardening-and-logs}

Alle Container haben ein schreibgeschütztes Root-Dateisystem, keine Linux-Capabilities und `no-new-privileges`. `app` und `backup` laufen als unprivilegierter Benutzer `node`; abgesehen von einem temporären `/tmp` im Speicher schreibt `app` nur nach `/data` und `backup` nur nach `/backups`. Caddy läuft in seinem Container als root und behält nur `NET_BIND_SERVICE` für die Ports 80 und 443. Docker verwendet für die Logs den Treiber `json-file`. Bei der Logrotation werden pro Container 3 Dateien mit je 10 MB aufbewahrt.

## nginx auf dem Host {#nginx-on-the-host}

Läuft auf dem Host schon nginx auf den Ports 80 und 443, nutze es statt Caddy. Stell beiden Deploy-Befehlen `PROXY=host` voran:

```sh
PROXY=host bash ops/deploy.sh init pairlist tasks.example.org
```

Damit entfällt Caddy, und die App wird nur auf `127.0.0.1:3847` veröffentlicht (`APP_PORT` ändert den Port auf dem Host; dann änderst du auch den Port in der nginx-Datei). Verwende bei jedem späteren Upgrade denselben Wert für `PROXY`, sonst startet das Skript Caddy, und das kollidiert mit nginx. `PROXY=host` ist eine Umgebungsvariable von `ops/deploy.sh`, keine Einstellung in `.env`.

`ops/nginx.conf.example` ist ein vollständiger, kommentierter vhost: Weiterleitung von HTTP auf HTTPS mit ACME-Passthrough, TLS 1.2/1.3, ein Request-Limit von 8 MB für das Hochladen von Anhängen, Proxy-Timeouts von 60 s (der Long Poll auf `/api` wird bis zu 25 s offen gehalten), ein mit der Client-Adresse überschriebenes `X-Forwarded-For` und ein optionales Rate-Limit auf `/api`, das standardmäßig auskommentiert ist. Security-Header setzt er nicht: HSTS, CSP und die übrigen sendet die App selbst, sie doppelt zu setzen ist ein Fehler. Die App nutzt Long Polling über reines HTTP, keine WebSockets, mehr ist also nicht nötig. Schritte bei einem Aufbau wie unter Debian oder Ubuntu:

```sh
sudo cp ops/nginx.conf.example /etc/nginx/sites-available/pairlist
sudo sed -i 's/tasks\.example\.org/YOUR.DOMAIN/g' /etc/nginx/sites-available/pairlist
sudo ln -s /etc/nginx/sites-available/pairlist /etc/nginx/sites-enabled/pairlist
```

nginx kann den TLS-Block nicht laden, bevor es das Zertifikat gibt. Kommentiere den `server`-Block für Port 443 aus, führe `sudo nginx -t && sudo systemctl reload nginx` aus, hol das Zertifikat, stell dann den Block wieder her und lade erneut:

```sh
sudo certbot certonly --webroot -w /var/www/html -d YOUR.DOMAIN
# den 443-Block wiederherstellen, dann:
sudo nginx -t && sudo systemctl reload nginx
curl --fail --silent --show-error --output /dev/null https://YOUR.DOMAIN/
```

Der App-Container setzt `TRUST_PROXY=1`: Er nimmt den letzten Eintrag von `X-Forwarded-For` als Client-Adresse für sein Login-Rate-Limit. Das stimmt nur bei genau einem Proxy davor, und nginx muss den Header wie im Beispiel überschreiben. Steht vor nginx noch ein Proxy oder CDN, sieht die App stattdessen dessen Adresse; ändere dann die Proxy-Konfiguration entsprechend oder verlass dich nicht auf Limits pro Client.

Fehlerbehebung:

- 502 Bad Gateway: Die App läuft nicht, ist nicht healthy oder nicht auf dem Port veröffentlicht, auf den nginx zeigt. Prüfe auf dem Host `docker compose -p pairlist ps` und `curl http://127.0.0.1:3847/`.
- 413 Request Entity Too Large beim Hochladen: `client_max_body_size` fehlt oder ist zu klein (nötig sind etwa 8m).
- Live-Updates oder Erinnerungen stocken, 504 nach einer Minute: `proxy_read_timeout` liegt unter dem Long Poll von 25 s, oder ein weiterer Proxy davor hat einen kürzeren Timeout.
- Für alle gilt dasselbe gemeinsame Rate-Limit (zum Beispiel scheitert die Anmeldung bei beiden Personen gleichzeitig): Die App sieht bei jeder Anfrage die Adresse von nginx. nginx setzt `X-Forwarded-For` nicht, oder im Container fehlt `TRUST_PROXY=1`.
- 429 auf `/api` ohne die Meldung der App: Das optionale `limit_req` von nginx hat gegriffen. Erhöhe `rate` und `burst` oder entfern es.

## Automatische Deployments von GitHub {#automatic-deploys-from-github}

Nachdem die Prüfungen auf `main` bestanden sind, leitet der Job `deploy` in `.github/workflows/check.yml` ein `git archive` über SSH an den Host. Er läuft nur, wenn das Repository-Secret `DEPLOY_HOST` gesetzt ist. In Forks und Klonen ohne dieses Secret überspringt der Job alle Schritte und gilt als erfolgreich. Die anderen Secrets sind `DEPLOY_SSH_KEY` und `DEPLOY_KNOWN_HOSTS`, und der SSH-Benutzer auf dem Host ist `agent`. Das Job-Log zeigt die Ausgabe des Deployments auf dem Host ohne Webadressen und ohne den Text von curl-Fehlern, weil die Logs eines öffentlichen Repositorys öffentlich sind.

Auf dem Host ist `ops/ship.sh` als `/usr/local/bin/pairlist-deploy` installiert, gehört root und ersetzt den Code in `TARGET`, bevor es das Upgrade mit `PROXY=host` ausführt. Der Deploy-Schlüssel in `authorized_keys` trägt `restrict,command="sudo -n /usr/local/bin/pairlist-deploy"`, und eine sudoers-Regel erlaubt genau diesen Befehl ohne Argumente. Weil sudo das Skript mit leerer Umgebung startet, liest es seine Einstellungen aus der root gehörenden Datei `/etc/pairlist-deploy.env` (Eigentümer root, für Gruppe und andere nicht beschreibbar, sonst lehnt das Skript sie ab):

```sh
DOMAIN=tasks.example.org   # erforderlich, es gibt keinen Standard
PROJECT=pairlist           # Standard: pairlist
TARGET=/opt/pairlist       # Standard: /opt/pairlist
#BACKUP_KEEP=14            # optional, wird an ops/deploy.sh übergeben
#BACKUP_HOURS=24
#APP_PORT=3847
#UPDATE_URL=               # ohne Wert: kein Hinweis auf neue Versionen
```

Ohne `DOMAIN` bricht das Skript mit einer klaren Meldung ab. Nach Änderungen an `ops/ship.sh` kopierst du es erneut auf den Host. Eine lokale `.env` in `TARGET` übersteht die Synchronisierung des Codes.

## Backup-Richtlinie {#backup-policy}

Der Backup-Dienst ohne Netzwerk bindet tasks schreibgeschützt ein. Er prüft jede Minute und beginnt sofort, wenn es kein aktuelles Backup gibt. Er nutzt das Online-Backup von node:sqlite, um festgeschriebene WAL-Änderungen in pair.db zu erfassen, einschließlich der in SQLite gespeicherten Anhänge. Er wandelt die Kopie in eine eigenständige Datenbank um, prüft die SQLite-Integrität, die Fremdschlüssel und die erforderlichen Tabellen und verschiebt die Kopie dann durch Umbenennen an ihren endgültigen Speicherort, bevor er alte Kopien löscht. Standardmäßig behält er die neuesten 14 erfolgreichen Snapshots, manuelle und beim Upgrade erstellte eingeschlossen. BACKUP_KEEP muss eine positive ganze Zahl sein. BACKUP_HOURS erlaubt 1 bis 168, Standard ist 24. Ein manueller Snapshot startet das Intervall neu.

Überwache den Zustand des Backup-Containers, den freien Speicherplatz und die Backup-Logs. Nach einem Fehler folgt nach einer Minute ein neuer Versuch. Fehlt ein Snapshot oder ist er älter als das Intervall plus zehn Minuten, schlägt der Health-Check fehl. Plane Speicher für die aktive Datenbank, alle aufbewahrten Kopien und mindestens eine Staging-Kopie ein. Prüfe nach einem unterbrochenen Backup, ob verwaiste .partial-Dateien zurückgeblieben sind.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml exec -T backup node ops/backup.mjs once
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml exec -T backup ls -t /backups
```

Das Volume `pairlist_backups` ist lokal und unverschlüsselt. Beschränke den Zugriff auf Docker und kopiere fertige `pair-*.db`-Dateien in einen verschlüsselten Speicher außerhalb des Hosts mit unabhängiger Aufbewahrung. Um einen fertigen Snapshot zu exportieren, ersetze `FILENAME` durch einen Dateinamen aus der Auflistung und nimm ein privates, eingebundenes, verschlüsseltes Ziel außerhalb des Hosts.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml cp backup:/backups/FILENAME /mnt/encrypted-offsite/pairlist/
```

Prüfe die Kopie und übe regelmäßig die Wiederherstellung. Die Caddy-Volumes und künftige Dateien außerhalb von SQLite müssen separat geschützt werden. Zeig niemals den Inhalt von Snapshots an, pack sie nicht in Quellcode-Archive und lösche beim Herunterfahren einer bestehenden Installation mit Compose down niemals die Volumes.

## In ein neues Projekt wiederherstellen {#recover-into-a-fresh-project}

Stoppe vor der Umstellung die Nutzung und den alten Stack. Behalte seine Volumes und den Quellcode. Verwende das Release, das zum Snapshot passt. Stellst du die Daten nach dem Verlust des Hosts wieder her, lege zuerst das externe Volume mit dem fertigen Snapshot an, lesbar für den Benutzer `node` des Images. Verwende für jede Wiederherstellung einen neuen Projektnamen. Der Recovery-Dienst bindet das alte Backup-Volume schreibgeschützt ein und läuft ohne Netzwerk. Er prüft eine Staging-Kopie, bevor er `pair.db` bereitstellt, und verweigert ein Ziel, das bereits die Datenbank oder ihre Journaldateien enthält.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml stop
env DOMAIN=tasks.example.org SOURCE_VOLUME=pairlist_backups docker compose --env-file /dev/null -p pairlistrecovered -f compose.yaml -f ops/recover.yaml run --build --rm --no-deps -T recover
```

Standardmäßig wird damit der neueste fertige Snapshot gewählt. Für eine bestimmte Version hängst du `node ops/backup.mjs restore FILENAME` nach `recover` an, nur mit dem aufgelisteten Dateinamen. Scheitert das, lass den alten Stack unangetastet und suche die Ursache. Gelingt es, starte den wiederhergestellten Stack, sobald wieder Benachrichtigungen verschickt und Anfragen bedient werden sollen. Er bekommt neue Volumes für Backups und Caddy. Plane Zeit für die Ausstellung des Zertifikats ein.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlistrecovered -f compose.yaml up --build -d --wait
```

Prüfe HTTPS, die erwarteten Aufgaben und Berechtigungen und den neuen Snapshot. Verwende für spätere Upgrades den Projektnamen pairlistrecovered. Eine Wiederherstellung setzt auch Sitzungen und den Stand der Benachrichtigungen zurück. Prüfe die Zugriffe und mögliche wiederholte Erinnerungen, bevor die Nutzung weitergeht.

## Betrieb auf Cloudflare {#cloudflare-operations}

Zum Deployment und zu den Worker-Einstellungen siehe den [Cloudflare-Schnellstart](../README.md#on-cloudflare-workers) und die [Konfiguration](configuration.md#cloudflare-workers).

### Erste Einladung und Passwort-Wiederherstellung {#first-invitation-and-password-recovery}

Öffne bei einem neuen Deployment die App und lege das erste Konto mit dem `ADMIN_TOKEN` als Einrichtungspasswort an. Sobald es ein Konto gibt, lassen sich mit dem Einrichtungspasswort keine Konten mehr anlegen. Lade die anderen vom ersten Konto aus unter **Partner einladen** ein oder mit dem Befehl unten.

Exportiere den `ADMIN_TOKEN` des deployten Workers in deiner Shell und ersetze den Beispiel-Host durch den HTTPS-Hostnamen deines Deployments. Die Beispiele verwenden `curl --json`, das einen JSON-Body mit `POST` sendet.

```sh
curl -sS --json '{"command":"invite"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Die Antwort ist `{"code":"…"}`. Der Registrierungscode gilt 24 Stunden und kann einmal verwendet werden. Öffne die App und wähl **Einladung erhalten? Konto erstellen**, um ihn einzulösen.

Ersetze `USERNAME` durch den Kontonamen, um einen Code zur Passwort-Wiederherstellung auszustellen.

```sh
curl -sS --json '{"command":"recover","name":"USERNAME"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Auch das liefert `{"code":"…"}`. Gib den Code der Person, der das Konto gehört, auf privatem Weg. Er gilt 15 Minuten und wird unter **Passwort vergessen?** eingegeben.

Ist das Worker-Secret nicht gesetzt oder fehlt das Bearer-Token oder ist es falsch, antwortet `/admin` mit 404. Der Endpunkt erlaubt zehn Anfragen pro Minute je Client-Adresse (bei IPv6 je /64), fehlgeschlagene Autorisierungsversuche eingerechnet. Weitere Anfragen liefern 429.

### Cloudflare-Daten wiederherstellen {#restore-cloudflare-data}

Cloudflare kann die SQLite-Datenbank des Durable Objects auf einen Zeitpunkt innerhalb der letzten 30 Tage zurücksetzen. Das stellt die gesamte Datenbank wieder her, einschließlich der Aufgaben, Anhänge, Sitzungen und des Benachrichtigungsstatus. Sorge dafür, dass während der Wiederherstellung und der anschließenden Prüfung keine Daten geändert werden. Point-in-Time-Recovery gibt es bei deployten Workern. Siehe [Cloudflares Dokumentation zur SQLite-Wiederherstellung](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/#pitr-point-in-time-recovery-api).

Sende `at` als Unix-Zeitstempel in Millisekunden. Dieses Beispiel stellt den Stand von vor etwa einer Minute her. Eine neu angelegte Datenbank hat für ihre ersten Minuten eventuell keine Historie. Lehnt Cloudflare einen Zeitpunkt ab, antwortet `/admin` mit HTTP 400 und `{"error":"Cannot restore: …"}` samt Begründung von Cloudflare.

```sh
curl -sS --json "{\"command\":\"restore\",\"at\":$(node -p 'Date.now() - 60000')}" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Speichere das `undo`-Bookmark aus der Antwort `{"undo":"…"}`. Das Durable Object fährt etwa eine Sekunde nach der Antwort herunter und lädt beim nächsten Start die wiederhergestellte Datenbank. Gib ihm einen Moment zum Herunterfahren und warte dann, bis `/admin` wieder antwortet, bevor du die Daten in der App prüfst. Um die Bereitschaft zu testen, sende `{}` mit demselben Authorization-Header. Erwartet wird HTTP 400 mit `{"error":"Invalid request"}`.

Musst du die Wiederherstellung nach der Prüfung rückgängig machen, sende den gespeicherten Wert `undo` als `bookmark`.

```sh
curl -sS --json '{"command":"restore","bookmark":"UNDO_BOOKMARK"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Warte den Neustart ab und prüfe die Daten erneut. Auch die Rücknahme liefert ein `undo`-Bookmark für den Stand, den sie ersetzt hat.

### Ein Cloudflare-Deployment aktualisieren {#update-a-cloudflare-deployment}

Hast du mit dem Button deployt, merge die neue Pairlist-Version aus `https://github.com/matthacksteiner/pairlist` in die Kopie in deinem GitHub-Konto und push sie. Workers Builds deployt dann die neue Version. Lass den Worker-Namen in `wrangler.jsonc`, wie er ist, damit das Deployment weiter seine bestehende Datenbank verwendet.

Hast du aus einem Klon deployt, führe in diesem Checkout `git pull`, `pnpm install --frozen-lockfile` und `pnpm exec wrangler deploy` aus. Behalte Worker-Namen und Konto bei, damit das Deployment weiter seine bestehende Datenbank verwendet. Wrangler behält das deployte Secret `ADMIN_TOKEN`.

## Lokale Prüfung und Runtime-Upgrades {#local-verification-and-runtime-upgrades}

Führe `bash ops/smoke.sh` auf einem Entwicklungsrechner mit Docker aus. Es nutzt eindeutige Projektnamen, ein internes Netzwerk, synthetische Daten und eigene Volumes. Den Proxy startet es nie. Die CI prüft zusätzlich die Shell-Syntax der ops-Skripte und führt `nginx -t` für `ops/nginx.conf.example` aus. Der Test wartet auf ein automatisches Backup, legt eine Testmarke an, erstellt manuelle und Upgrade-Backups, prüft die Aufbewahrung von zwei Kopien, entfernt die Testmarke aus der Quelle, stellt die Daten in einem anderen Projekt wieder her, prüft, dass Überschreiben verweigert wird, wartet, bis die App healthy ist, und liest die wiederhergestellte Testmarke. Beim Aufräumen werden beide temporären Projekte samt Volumes entfernt.

Docker und der primäre CI-Job sind auf Node 24.24.0 festgelegt. Weil sich node:sqlite ändern kann, führt die CI die Anwendungstests und die isolierte Wiederherstellungsübung auch mit dem neuesten Patch von Node 24 in einem Wegwerf-Checkout aus. Bevor du die festgelegte Version änderst, aktualisiere Dockerfile und Workflow gemeinsam, führe beide Jobs erneut aus und teste die Migrationen mit bereinigten Testdaten aus einer früheren Version. Der synthetische Wiederherstellungstest allein belegt nicht die Kompatibilität mit jeder historischen Datenbank.
