<!-- f4f9760ed638 -->

# Problemen oplossen

Problemen waar mensen tegenaan lopen als ze Pairlist hosten. Fouten die alleen achter nginx voorkomen, staan ook in [operations.md](operations.md#nginx-on-the-host).

**`docker compose up` stopt met `required variable DOMAIN is missing a value`.** Zet `DOMAIN` in `.env` naast `compose.yaml` (`cp .env.example .env`). De scripts in `ops/` lezen `.env` niet; geef de hostnaam mee als laatste argument.

**Poort 80 of 443 is al in gebruik.** Er draait een andere webserver op de host. Gebruik die als proxy in plaats van Caddy: zie [Bestaande nginx op de host](configuration.md#existing-nginx-on-the-host) (`PROXY=host`).

**De site laadt niet of de browser waarschuwt voor het certificaat.** Caddy kan alleen een certificaat krijgen als het DNS-record voor `DOMAIN` naar de host verwijst en de poorten 80 en 443 vanaf internet bereikbaar zijn. Controleer `docker compose logs proxy` en sta beide poorten toe in de firewall van de host en van je provider.

**Inloggen werkt niet via gewoon HTTP op een LAN-adres.** Cookies hebben de vlag `Secure`, en `INSECURE=1` wordt genegeerd tenzij `HOST` `127.0.0.1` is. Gebruik HTTPS, of bereik een ontwikkelserver op `127.0.0.1` via een SSH-tunnel (`ssh -L 3847:127.0.0.1:3847 your-server`) of, voor een telefoon via USB, met `adb reverse tcp:3847 tcp:3847`.

**Uploads mislukken met 413 achter nginx.** nginx beperkt de requestbody standaard tot 1 MB. Bijlagen worden als base64 verstuurd, dus 5 MiB wordt ongeveer 7 MB. Stel `client_max_body_size 8m;` in zoals in `ops/nginx.conf.example`.

**Live-updates haperen of de proxy geeft na een minuut een 504.** Een time-out van de proxy is korter dan de long poll van 25 seconden. Houd `proxy_read_timeout` op 60 s of hoger.

**Herinneringen komen niet aan.** Controleer of herinneringen op het apparaat zijn ingeschakeld (**Herinneringen inschakelen** in het accountmenu) en of meldingen zijn toegestaan. Web push vereist HTTPS en een browser uit de lijst met ondersteunde browsers. Sta op Android wekkers en herinneringen toe en maak voor de app een uitzondering op de strenge batterijbesparingsinstellingen. Bezorging is niet gegarandeerd, en herinneringen die tijdens een onderbreking zijn gemist, worden niet alsnog verstuurd.

**Inloggen geeft 429 met ‘Probeer het over een minuut opnieuw’.** Per minuut staat de server 30 pogingen per clientadres toe en 3 mislukte pogingen per account en adres. Hij voert ook hoogstens twee wachtwoordberekeningen tegelijk uit. Wacht een minuut. Gebeurt het bij meerdere mensen tegelijk, dan ziet de app bij elk verzoek het adres van de proxy: controleer of de proxy `X-Forwarded-For` instelt en of `TRUST_PROXY=1` is ingesteld.

**Iemand is het wachtwoord vergeten.** Voer `docker compose exec -T app node server/index.js recover USERNAME` uit en geef de code vertrouwelijk door. Hij is 15 minuten geldig; diegene voert hem in onder **Wachtwoord vergeten?**.

**De server stopt met `pairlist: PORT must be…`, `INSECURE must be 0 or 1…` of `cannot open the database in DATA=…`.** De melding noemt de variabele. `PORT` moet een geheel getal tot en met 65535 zijn, `INSECURE` en `TRUST_PROXY` moeten `0` of `1` zijn, `UPDATE_URL` moet een webadres zijn of leeg, en `DATA` moet een map zijn die de server kan aanmaken en waarin hij kan schrijven.

**De server start niet of `pnpm install` geeft een waarschuwing over de engine.** Pairlist heeft Node 24 nodig voor `node:sqlite`. Controleer `node -v`.

**Bij het verplaatsen van een taak verschijnt ‘Verplaats of verwijder eerst de subtaken’.** De server is ouder dan de app en kan een taak niet samen met haar subtaken verplaatsen. [Werk de server bij](../README.md#updating).

**De browser meldt geen nieuwe versie van de server.** Alleen het eerste account ziet **Je server bijwerken** in de zijbalk, en alleen bij versies met iets nieuws te melden. Telefoons tonen het alleen in het accountmenu. De server controleert hoogstens één keer per dag of er een nieuwe versie is en heeft uitgaande toegang tot `raw.githubusercontent.com` nodig. Controleer of `UPDATE_URL` niet op een lege waarde staat. Een versie van vóór deze functie moet je één keer bijwerken zonder de hint.

**De Android-app meldt dat een nieuwe versie een nieuwere server vereist.** De nieuwe versie gebruikt iets wat je server nog niet heeft. [Werk de server bij](../README.md#updating), open de app opnieuw en tik op **Bijwerken**.

**De Android-app vindt geen nieuwe versie.** Alleen versies van de releasepagina controleren op updates, hoogstens één keer per dag. Een versie met alleen kleine verbeteringen toont geen regel boven de lijst, maar wel **Update beschikbaar** in de instellingen. Controleer of **Naar updates zoeken** aanstaat. Een versie van vóór deze functie moet je één keer handmatig bijwerken.

**Android installeert de update niet.** Sta **Onbekende apps installeren** toe voor Pairlist in de Android-instellingen en maak wat opslagruimte vrij. Lukt het nog niet, download dan de APK van de [releasepagina](https://github.com/matthacksteiner/pairlist/releases) en open die. Verwijder de app niet eerst: daarmee wis je de gegevens die alleen op de telefoon staan en niet-verzonden wijzigingen.

## Cloudflare Workers {#cloudflare-workers}

**Inloggen mislukt met fout 1102.** Kijk in de metrics van de Worker of Cloudflare het verzoek heeft gestopt vanwege CPU- of geheugengebruik. Bij het inloggen worden wachtwoorden met scrypt gehasht. Overschrijden verzoeken de CPU-limiet van Workers Free, stap dan over op Workers Paid voor een hoger CPU-budget van de Worker. Zie [Cloudflare's error reference](https://developers.cloudflare.com/workers/observability/errors/) en [Workers limits](https://developers.cloudflare.com/workers/platform/limits/).

**Een nieuw `workers.dev`-adres geeft een TLS-fout.** Bij een eerste deploy kan het uitgeven van het certificaat een paar minuten duren. Wacht even en probeer de HTTPS-URL die Wrangler toont opnieuw. Blijft het zo, controleer dan of de `workers.dev`-route voor je Worker is ingeschakeld. Zie [Cloudflare's `workers.dev` settings](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).
