<!-- f4f9760ed638 -->

# Fehlerbehebung

Probleme, auf die man beim Hosten von Pairlist stößt. Fehler, die nur hinter nginx auftreten, behandelt auch [operations.md](operations.md#nginx-on-the-host).

**`docker compose up` bricht mit `required variable DOMAIN is missing a value` ab.** Setz `DOMAIN` in der `.env` neben `compose.yaml` (`cp .env.example .env`). Die Skripte in `ops/` lesen `.env` nicht; gib den Hostnamen als letztes Argument an.

**Port 80 oder 443 ist schon belegt.** Auf dem Host läuft ein anderer Webserver. Nutze ihn statt Caddy als Proxy: siehe [Vorhandenes nginx auf dem Host](configuration.md#existing-nginx-on-the-host) (`PROXY=host`).

**Die Seite lädt nicht, oder der Browser warnt vor dem Zertifikat.** Caddy bekommt nur dann ein Zertifikat, wenn der DNS-Eintrag für `DOMAIN` auf den Host zeigt und die Ports 80 und 443 aus dem Internet erreichbar sind. Sieh in `docker compose logs proxy` nach und gib beide Ports in der Firewall des Hosts und deines Anbieters frei.

**Die Anmeldung funktioniert nicht über reines HTTP unter einer LAN-Adresse.** Cookies tragen das Flag `Secure`, und `INSECURE=1` wird ignoriert, wenn `HOST` nicht `127.0.0.1` ist. Verwende HTTPS oder greife auf einen Entwicklungsserver auf `127.0.0.1` über einen SSH-Tunnel (`ssh -L 3847:127.0.0.1:3847 your-server`) oder, für ein Handy per USB, mit `adb reverse tcp:3847 tcp:3847` zu.

**Uploads scheitern hinter nginx mit 413.** nginx begrenzt Request-Bodys standardmäßig auf 1 MB. Anhänge werden als Base64 gesendet, aus 5 MiB werden also etwa 7 MB. Setz `client_max_body_size 8m;` wie in `ops/nginx.conf.example`.

**Live-Updates stocken, oder der Proxy liefert nach einer Minute 504.** Ein Proxy-Timeout ist kürzer als der Long Poll von 25 Sekunden. Setz `proxy_read_timeout` auf mindestens 60 s.

**Erinnerungen kommen nicht an.** Prüfe, ob auf dem Gerät Erinnerungen aktiviert sind (**Benachrichtigungen aktivieren** im Kontomenü) und Benachrichtigungen erlaubt sind. Web-Push braucht HTTPS und einen Browser aus der Liste der unterstützten Browser. Auf Android erlaubst du „Wecker & Erinnerungen“ und nimmst die App vom aggressiven Energiesparen aus. Die Zustellung kann nicht garantiert werden, und Erinnerungen, die während einer Unterbrechung ausgefallen sind, werden nicht nachgeholt.

**Die Anmeldung liefert 429 „Versuche es in einer Minute erneut“.** Pro Minute erlaubt der Server 30 Versuche je Client-Adresse und 3 fehlgeschlagene Versuche je Konto und Adresse. Außerdem berechnet er höchstens zwei Passwort-Hashes gleichzeitig. Warte eine Minute. Trifft es mehrere Personen gleichzeitig, sieht die App bei jeder Anfrage die Adresse des Proxys: Prüfe, ob der Proxy `X-Forwarded-For` setzt und `TRUST_PROXY=1` gesetzt ist.

**Jemand hat das Passwort vergessen.** Führe `docker compose exec -T app node server/index.js recover USERNAME` aus und gib den Code auf privatem Weg weiter. Er gilt 15 Minuten; eingegeben wird er unter **Passwort vergessen?**.

**Der Server bricht mit `pairlist: PORT must be…`, `INSECURE must be 0 or 1…` oder `cannot open the database in DATA=…` ab.** Die Meldung nennt die Variable. `PORT` muss eine ganze Zahl bis 65535 sein, `INSECURE` und `TRUST_PROXY` müssen `0` oder `1` sein, `UPDATE_URL` muss eine Webadresse oder leer sein, und `DATA` muss ein Verzeichnis sein, das der Server anlegen und beschreiben kann.

**Der Server startet nicht, oder `pnpm install` warnt wegen der Engine.** Pairlist braucht Node 24 für `node:sqlite`. Prüfe die Node-Version mit `node -v`.

**Beim Verschieben einer Aufgabe erscheint „Verschiebe oder lösche zuerst die Unteraufgaben“.** Der Server ist älter als die App und kann eine Aufgabe nicht zusammen mit ihren Unteraufgaben verschieben. [Aktualisiere den Server](../README.md#updating).

**Der Browser meldet keine neue Version des Servers.** Nur das erste Konto sieht **Server aktualisieren** in der Seitenleiste, und nur bei Versionen, die etwas Neues zu berichten haben. Handys zeigen es nur im Kontomenü. Der Server fragt höchstens einmal am Tag nach und braucht dafür ausgehenden Zugriff auf `raw.githubusercontent.com`. Prüfe, dass `UPDATE_URL` nicht auf einen leeren Wert gesetzt ist. Eine Version, die älter als diese Funktion ist, braucht einmal ein Update ohne Hinweis.

**Die Android-App sagt, eine neue Version brauche einen neueren Server.** Die neue Version nutzt etwas, das dein Server noch nicht hat. [Aktualisiere den Server](../README.md#updating), öffne die App erneut und tipp auf **Aktualisieren**.

**Die Android-App findet keine neue Version.** Nur die Versionen von der Release-Seite suchen nach Updates, und zwar höchstens einmal am Tag. Eine Version mit nur kleinen Korrekturen zeigt keine Zeile über der Liste, aber **Update verfügbar** in den Einstellungen. Prüfe, ob **Nach Updates suchen** eingeschaltet ist. Eine Version, die älter als diese Funktion ist, braucht einmal ein Update von Hand.

**Android installiert das Update nicht.** Erlaube für Pairlist in den Android-Einstellungen **Installieren unbekannter Apps** und schaff etwas Speicherplatz. Klappt es weiterhin nicht, lade die APK von der [Release-Seite](https://github.com/matthacksteiner/pairlist/releases) herunter und öffne sie. Deinstalliere die App nicht vorher: Dabei werden die nur auf dem Handy gespeicherten Daten und nicht gesendete Änderungen gelöscht.

## Cloudflare Workers {#cloudflare-workers}

**Die Anmeldung scheitert mit Fehler 1102.** Sieh in den Metriken des Workers nach, ob Cloudflare die Anfrage wegen CPU- oder Speicherverbrauch abgebrochen hat. Die Anmeldung nutzt scrypt, um Passwörter zu hashen. Überschreiten Anfragen das CPU-Limit von Workers Free, wechsle zu Workers Paid, das dem Worker mehr CPU-Budget gibt. Siehe [Cloudflares Fehlerreferenz](https://developers.cloudflare.com/workers/observability/errors/) und [Limits von Workers](https://developers.cloudflare.com/workers/platform/limits/).

**Eine neue `workers.dev`-Adresse liefert einen TLS-Fehler.** Beim ersten Deployment kann die Ausstellung des Zertifikats ein paar Minuten dauern. Warte und rufe die von Wrangler ausgegebene HTTPS-URL erneut auf. Bleibt der Fehler, prüfe, ob die `workers.dev`-Route für deinen Worker aktiviert ist. Siehe [Cloudflares Einstellungen zu `workers.dev`](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).
