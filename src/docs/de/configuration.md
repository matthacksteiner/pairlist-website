<!-- 27b34fad3861 -->

# Konfiguration und Deployment

Diese Seite listet alle Einstellungen auf und beschreibt die unterstützten Möglichkeiten, Pairlist auf einem Server bereitzustellen. Den kurzen Weg beschreibt die [README](../README.md#quick-start). In [operations.md](operations.md) stehen die Schritt-für-Schritt-Anleitungen für Skripte, nginx, Backups und Wiederherstellung.

## Server-Einstellungen {#server-settings}

Der Node-Server liest seine Einstellungen aus Umgebungsvariablen. Ungültige Werte brechen den Start mit einer einzeiligen Meldung ab, die mit `pairlist:` beginnt.

| Variable | Standard | Bedeutung |
| --- | --- | --- |
| `PORT` | `3847` | Port, auf dem der Server lauscht, 0 bis 65535. |
| `HOST` | `127.0.0.1` | Adresse, auf der er lauscht. Das Docker-Image setzt `0.0.0.0`. |
| `DATA` | `data` | Verzeichnis für die SQLite-Datenbank (`pair.db`). Das Image verwendet `/data`. |
| `INSECURE` | `0` | `1` sendet Cookies ohne das Flag `Secure`, damit die Anmeldung über reines HTTP funktioniert. Wird nur beachtet, wenn `HOST` gleich `127.0.0.1` ist, sonst mit einer Warnung ignoriert. Nur für die Entwicklung. |
| `TRUST_PROXY` | `0` | `1` nimmt die Client-Adresse aus dem letzten Eintrag von `X-Forwarded-For`. Nur für einen Server, der ausschließlich über genau einen vertrauenswürdigen Proxy erreichbar ist. Compose setzt das für den App-Container. |
| `CONTACT` | `mailto:admin@example.org` | Kontakt für das Subject von Web-Push (VAPID): eine `https:`-URL oder eine `mailto:`-Adresse. Compose setzt `https://` plus deine `DOMAIN`. |
| `UPDATE_URL` | die Release-Notes auf `main` im Pairlist-Repository auf GitHub | Wo der Server nach neueren Release-Notes sucht, um das erste Konto auf eine neue Version hinzuweisen. Er fragt höchstens einmal am Tag und nur, solange jemand mit diesem Konto die Web-App nutzt. Mit leerem Wert schaltest du das aus. |

Keine davon ist erforderlich.

## Docker-Compose-Einstellungen (`.env`) {#docker-compose-settings-env}

| Variable | Standard | Erforderlich | Bedeutung |
| --- | --- | --- | --- |
| `DOMAIN` | keiner | ja | Öffentlicher Hostname. Caddy beantragt dafür das Zertifikat. |
| `BACKUP_KEEP` | `14` | nein | Anzahl der Backup-Snapshots, die behalten werden (positive ganze Zahl). |
| `BACKUP_HOURS` | `24` | nein | Stunden zwischen den Snapshots, 1 bis 168. |
| `UPDATE_URL` | siehe oben | nein | `UPDATE_URL=` ohne Wert schaltet den Hinweis auf neue Versionen aus. |
| `APP_PORT` | `3847` | nein | Nur mit `PROXY=host`: Loopback-Port, auf dem die App veröffentlicht wird. |

[`.env.example`](../.env.example) ist die Vorlage. Ein einfaches `docker compose` liest die `.env` neben `compose.yaml`. Die Skripte in `ops/` tun das bewusst nicht: Sie starten Compose mit `--env-file /dev/null`, nehmen `DOMAIN` aus ihren Argumenten und die optionalen Einstellungen aus der Umgebung des Befehls, zum Beispiel `BACKUP_KEEP=30 bash ops/deploy.sh upgrade pairlist tasks.example.org`. Committe `.env` niemals.

`PROXY=host` ist ebenfalls keine Einstellung für `.env`. Es ist eine Umgebungsvariable von `ops/deploy.sh`, die Caddy auslässt (siehe unten).

## Möglichkeiten für das Deployment {#deployment-options}

Die Anmeldeseite bittet Suchmaschinen, sie nicht aufzunehmen (`noindex`), damit die Adresse deines Servers nicht in Suchergebnissen auftaucht. Das schützt den Server nicht; das leisten Konten und Einladungen.

### Caddy über Compose (Standard) {#caddy-through-compose-default}

Das ist der [Schnellstart](../README.md#quick-start). Compose startet drei Dienste:

- `app`: der Pairlist-Server.
- `backup`: eine Snapshot-Schleife ohne Netzwerkzugriff.
- `proxy`: Caddy mit automatischem HTTPS.

Nur Caddy veröffentlicht Ports (80 und 443). Die Daten liegen im benannten Volume `tasks`, die Snapshots in `backups`. Behalte zwischen den Läufen denselben Namen für das Projektverzeichnis, weil Compose daraus die Volume-Namen ableitet. Alle Container laufen mit schreibgeschütztem Root-Dateisystem, ohne Linux-Capabilities (Caddy behält die, mit der es die Ports 80 und 443 bindet) und mit `no-new-privileges`.

### Vorhandenes nginx auf dem Host {#existing-nginx-on-the-host}

Belegt der Host die Ports 80 und 443 bereits, lass Caddy weg und veröffentliche die App nur auf `127.0.0.1:3847`:

```sh
PROXY=host bash ops/deploy.sh init pairlist tasks.example.org
```

Verwende bei jedem späteren `upgrade` dasselbe `PROXY=host`, sonst startet das Skript Caddy, und das kollidiert mit nginx. [`ops/nginx.conf.example`](../ops/nginx.conf.example) ist ein vollständiger, kommentierter vhost für diesen Aufbau: Weiterleitung von HTTP auf HTTPS, TLS, ein Request-Limit von 8 MB für Anhänge, Proxy-Timeouts von 60 s und ein mit der Client-Adresse überschriebenes `X-Forwarded-For`. [operations.md](operations.md#nginx-on-the-host) enthält die Installation Schritt für Schritt, samt Zertifikat. Ohne die Skripte nimmst du `docker compose -f compose.yaml -f ops/host-proxy.yaml up -d --build app backup`.

### Nur ein vertrauenswürdiger Proxy {#one-trusted-proxy-only}

Die App ist für den Betrieb hinter genau einem Reverse Proxy ausgelegt (Caddy oder nginx). Mit `TRUST_PROXY=1` verwendet sie den letzten Eintrag von `X-Forwarded-For` als Client-Adresse für ihr Anmelde-Limit. Steht ein zweiter Proxy oder ein CDN davor, sieht die App dessen Adresse, und alle teilen sich ein Limit. Mach den App-Port niemals direkt aus dem Internet erreichbar, wenn `TRUST_PROXY=1` gesetzt ist.

### Automatische Deployments {#automatic-deploys}

Der Workflow in `.github/workflows/check.yml` kann `main` über SSH deployen, nachdem die Prüfungen bestanden sind. Er tut nichts, solange das Repository-Secret `DEPLOY_HOST` nicht gesetzt ist, Forks sind also nicht betroffen. Siehe [operations.md](operations.md#automatic-deploys-from-github).

### Ohne Docker {#without-docker}

Ein Produktivbetrieb ohne Docker ist kein unterstützter Aufbau, und dieses Repository enthält weder eine systemd-Unit noch Ähnliches. Willst du es trotzdem, brauchst du:

- Node 24 und `pnpm install --prod --frozen-lockfile`.
- Ein beschreibbares Verzeichnis `DATA`, das du selbst sicherst. Den Backup-Dienst gibt es nur mit Compose.
- Einen Proxy davor, der TLS terminiert. Die App spricht reines HTTP, und ohne `INSECURE=1` setzt sie `Secure`-Cookies, die der Browser nur über HTTPS behält.

Starte sie mit `node server/index.js` (oder `pnpm start`) und setz `TRUST_PROXY=1` nur wie oben beschrieben. Der Server beendet sich bei `SIGTERM` und `SIGINT` sauber, und `GET /` funktioniert als Health-Check.

### Cloudflare Workers {#cloudflare-workers}

Deploye mit dem Button **Deploy to Cloudflare** oder aus einem Klon, beides beschreibt der [Cloudflare-Schnellstart](../README.md#on-cloudflare-workers). Die `wrangler.jsonc` im Hauptverzeichnis konfiguriert den Worker, die statischen Dateien und ein Durable Object mit SQLite für deine Daten. Der Button kopiert das Repository in dein GitHub-Konto und verbindet diese Kopie mit Workers Builds, sodass jeder Push in dieses Repository ein neues Deployment auslöst. Das erforderliche Secret liest er aus `.dev.vars.example` und dessen Beschreibung aus `cloudflare.bindings` in `package.json`.

- **`ADMIN_TOKEN`** ist ein erforderliches Worker-Secret. Verwende einen starken Zufallswert. Solange es kein Konto gibt, fragt die App diesen Wert als Einrichtungspasswort ab, um das erste Konto anzulegen. Er schützt außerdem die [Betreiber-Anfragen](operations.md#first-invitation-and-password-recovery). Beim ersten Deployment exportierst du ihn in deiner Shell und übergibst `--secrets-file .dev.vars.example`, damit Wrangler ihn mit dem Worker hochlädt. Bei einem deployten Worker setzt oder wechselst du ihn mit `pnpm exec wrangler secret put ADMIN_TOKEN` aus dem Checkout. Siehe [Cloudflares Anleitung zu Secrets](https://developers.cloudflare.com/workers/configuration/secrets/#secrets-on-deployed-workers).
- **`CONTACT`** ist optional und nicht Teil des Einrichtungsformulars. Um ihn zu setzen, trag ihn in `wrangler.jsonc` unter `vars` ein. Nimm als Web-Push-Kontakt eine `https:`-URL oder eine `mailto:`-Adresse. Fehlt der Wert, ist er leer oder ungültig (ein ungültiger Wert wird als Warnung protokolliert), verwendet Pairlist den HTTPS-Ursprung der ersten Anfrage an die App, speichert ihn in der Datenbank und behält ihn, auch nach einem Neustart.
- **`UPDATE_URL`** ist eine Variable in `wrangler.jsonc` unter `vars` mit derselben Bedeutung wie bei Node. Das Einrichtungsformular braucht einen Wert, lass ihn also dort stehen. Um den Hinweis auf neue Versionen auszuschalten, setz ihn in `wrangler.jsonc` auf `""` und deploye erneut.
- **Workers Free und Workers Paid** unterstützen beide den SQLite-Speicher, den Pairlist nutzt. Free hat ein tägliches Anfragelimit und ein kleineres CPU-Budget für den Worker. Das Durable Object hat eigene Limits für Anfragen, aktive Laufzeit und Speicher. Offene Clients nutzen Long Polling, das das Objekt aktiv hält. Bei Paid gelten höhere Limits. Für die Nutzung über das enthaltene Kontingent hinaus können Kosten anfallen. Siehe [Limits von Workers](https://developers.cloudflare.com/workers/platform/limits/) und [Preise für Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing/).
- **Eigene Domain.** Beginne mit der `workers.dev`-Adresse, die Wrangler ausgibt. Um einen Hostnamen in einer aktiven Cloudflare-Zone anzubinden, trag ihn in `wrangler.jsonc` unter `routes` als Custom Domain ein, zum Beispiel `"routes": [{ "pattern": "tasks.example.org", "custom_domain": true }]`, und deploye erneut. Cloudflare erstellt den DNS-Eintrag und das TLS-Zertifikat. Siehe [Cloudflare Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
- **Spracheingabe.** Nutze einen Sprachanbieter, den der deployte Worker über das Internet erreicht. Ein Anbieter, der nur in deinem lokalen Netz erreichbar ist, funktioniert mit Node in diesem Netz.

Für die lokale Entwicklung exportierst du einen Test-`ADMIN_TOKEN` und führst `pnpm run cf:dev` aus. Du kannst auch eine lokale `.dev.vars` nach dem Muster von [`.dev.vars.example`](../.dev.vars.example) verwenden. Git ignoriert `.dev.vars`.

## Server-Befehle {#server-commands}

Führe sie auf dem Node-Server aus. Mit Docker stellst du `docker compose exec -T app` voran. Bei Cloudflare verwendest du den [Betreiber-Endpunkt](operations.md#first-invitation-and-password-recovery).

| Befehl | Was er tut |
| --- | --- |
| `node server/index.js invite` | Gibt einen Einmal-Code zur Registrierung aus, 24 Stunden gültig. |
| `node server/index.js recover USERNAME` | Gibt einen Code zur Passwort-Wiederherstellung für dieses Konto aus, 15 Minuten gültig. |

## Spracheingabe {#voice-input}

Die Spracheingabe schickt eine Aufnahme an einen Sprachdienst und bekommt die Aufgaben zurück. Pairlist funktioniert mit jedem Dienst, der eine OpenAI-kompatible API anbietet. Das Formular ist zu Beginn mit OpenRouter und den empfohlenen Modellen ausgefüllt; die Funktion bleibt verborgen, bis das Formular einmal gespeichert ist.

Melde dich mit dem ersten Konto an und öffne im Kontomenü **Spracheingabe** (in der Android-App unter deinem Benutzernamen). Die Einstellungen gelten für alle Konten auf dem Server.

| Feld | Bedeutung |
| --- | --- |
| **Basis-URL** | Die API-Adresse bis einschließlich der Version, zum Beispiel `https://openrouter.ai/api/v1` oder `https://api.openai.com/v1`. Pairlist hängt `/audio/transcriptions` und `/chat/completions` an. Bei Node ist `http:` für einen Dienst im eigenen Netz erlaubt. Bei Cloudflare nimmst du einen Anbieter, der aus dem Internet erreichbar ist. |
| **API-Schlüssel** | Wird als `Authorization: Bearer` gesendet. Ist ein Schlüssel gespeichert, erscheint anstelle des Feldes der Hinweis **Gespeichert**. Mit **Ersetzen** gibst du einen neuen Schlüssel ein, mit **Entfernen** löschst du den gespeicherten Schlüssel beim nächsten Speichern. Eine neue Adresse auf einem anderen Host löscht den gespeicherten Schlüssel, wenn du ihn nicht erneut eingibst; die Zeile sagt das, bevor du speicherst. Ein lokaler Dienst ohne Schlüssel funktioniert auch. |
| **Modelle** | Bei einer OpenRouter-Adresse wählst du eines der Paare unten oder **Eigene Modelle**. Bei OpenRouter erscheinen die beiden Modellfelder nur bei Auswahl von **Eigene Modelle**, bei anderen Adressen dagegen immer, weil die Vorschläge Modell-IDs von OpenRouter sind. Wählst du zuerst einen Vorschlag, werden die Felder vorausgefüllt. So kannst du den Vorschlag als Ausgangspunkt für deine eigenen Modelle verwenden. |
| **Transkriptionsmodell** (optional) | Ein Speech-to-Text-Modell wie `mistralai/voxtral-mini-transcribe-3-0` bei OpenRouter oder `whisper-1` bei OpenAI. Pairlist holt zuerst das Transkript und schickt dann den Text an das Aufgabenmodell. |
| **Aufgabenmodell** | Ein Chat-Modell, das aus dem Transkript Aufgaben macht. Ohne Transkriptionsmodell bekommt es die Aufnahme selbst als WebM-, Ogg-, MP4- oder M4A-Audio, es muss also Audio in diesen Formaten verstehen, etwa `xiaomi/mimo-v2.6-flash` bei OpenRouter. Die eigenen Chat-Modelle von OpenAI nehmen nur WAV und MP3: Bei OpenAI stellst du ein Transkriptionsmodell ein. |

Die Vorschläge für OpenRouter, im Dezember 2026 mit einer deutschen Aufnahme getestet:

| Vorschlag | Transkriptionsmodell | Aufgabenmodell | Hinweise |
| --- | --- | --- | --- |
| **Empfohlen** | `mistralai/voxtral-mini-transcribe-3-0` | `anthropic/claude-haiku-5.5` | Am genauesten; lässt Füllwörter weg. Etwa 5 Sekunden und ein Zehntel Cent pro Aufnahme. |
| **Günstig** | `nvidia/nemotron-3.5-transcribe` | `xiaomi/mimo-v2.6-flash` | Kostet etwa ein Drittel; ordnet ab und zu ein Projekt zu, das nicht genannt wurde. |
| **Ein Schritt** | (leer) | `xiaomi/mimo-v2.6-flash` | Das Aufgabenmodell hört selbst zu. Langsamer, und Füllwörter können in Titeln landen. |

Modellnamen ändern sich oft. Nimm sie aus der Modellliste deines Anbieters; bei OpenRouter kannst du sie nach Eingabeart (Audio) und Ausgabeart (Transkription) filtern.

So funktioniert es: Der Browser oder die App nimmt auf (WebM, Ogg oder MP4 im Browser, MP4/AAC auf Android) und schickt die Aufnahme an deinen Server, der sie an den Dienst weiterleitet. Beide Aufrufe zusammen dürfen bis zu 55 Sekunden dauern, das bleibt unter den 60-Sekunden-Timeouts des nginx-Beispiels. Eine Aufnahme darf bis zu 5 MiB groß sein, was für eine Aufnahme von 5 Minuten auf dem Client mehr als ausreicht. Jedes Konto kann 6 Erkennungen pro Minute starten. Die Kosten hängen von deinem Anbieter ab.

Was deinen Server verlässt: die Aufnahme oder ihr Transkript, das aktuelle Datum mit Uhrzeit sowie die Namen der Projekte, Abschnitte, Personen und Etiketten des Kontos, damit der Dienst sie zuordnen kann. Wähle einen Anbieter, dessen Datenrichtlinie du akzeptierst. Bei OpenRouter kannst du dein Konto auf Anbieter ohne Datenspeicherung beschränken (Zero Data Retention). Manche Modelle schlagen dann mit einem Fehler 424 fehl, weil keiner ihrer Anbieter die Bedingung erfüllt; bei den Gemini-Modellen von Google war das im Dezember 2026 der Fall. Die drei Vorschläge funktionieren damit.

## Ressourcenbedarf {#resource-needs}

Rechne bei einem kleinen Node-Server mit etwa 1 GiB RAM. Jede Anmeldung hasht das Passwort mit scrypt (etwa 128 MiB pro Berechnung, höchstens zwei gleichzeitig). Die Datenbank wächst mit den Anhängen, die in ihr gespeichert werden (jeweils bis zu 5 MiB). Plane Speicherplatz für die Datenbank, jeden aufbewahrten Snapshot und eine Staging-Kopie ein.
