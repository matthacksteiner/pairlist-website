<!-- 27b34fad3861 -->

# Configuratie en uitrol

Deze pagina beschrijft alle instellingen en de ondersteunde manieren om Pairlist op een server te zetten. De [README](../README.md#quick-start) bevat een korte handleiding om aan de slag te gaan. [operations.md](operations.md) bevat de stappenplannen voor scripts, nginx, back-ups en herstel.

## Serverinstellingen {#server-settings}

De Node-server leest zijn instellingen uit omgevingsvariabelen. Bij ongeldige waarden start hij niet en meldt hij dat in één regel die begint met `pairlist:`.

| Variabele | Standaard | Betekenis |
| --- | --- | --- |
| `PORT` | `3847` | Poort waarop wordt geluisterd, 0 tot en met 65535. |
| `HOST` | `127.0.0.1` | Adres waarop wordt geluisterd. De Docker-image stelt `0.0.0.0` in. |
| `DATA` | `data` | Map voor de SQLite-database (`pair.db`). De image gebruikt `/data`. |
| `INSECURE` | `0` | `1` verstuurt cookies zonder de vlag `Secure`, zodat inloggen via gewoon HTTP werkt. Geldt alleen als `HOST` `127.0.0.1` is, anders wordt het met een waarschuwing genegeerd. Alleen voor ontwikkeling. |
| `TRUST_PROXY` | `0` | `1` neemt het adres van de client uit de laatste waarde van `X-Forwarded-For`. Alleen voor een server die uitsluitend via precies één vertrouwde proxy bereikbaar is. Compose stelt dit in voor de app-container. |
| `CONTACT` | `mailto:admin@example.org` | Contact voor het onderwerp van web push (VAPID): een `https:`-URL of een `mailto:`-adres. Compose zet het op `https://` plus je `DOMAIN`. |
| `UPDATE_URL` | de release notes op `main` in de Pairlist-repository op GitHub | Waar de server naar nieuwere release notes zoekt, om het eerste account over een nieuwe versie te informeren. De server controleert hoogstens één keer per dag of er een nieuwe versie is en alleen zolang dat account de browser gebruikt. Geef een lege waarde om dit uit te schakelen. |

Geen ervan is verplicht.

## Instellingen voor Docker Compose (`.env`) {#docker-compose-settings-env}

| Variabele | Standaard | Verplicht | Betekenis |
| --- | --- | --- | --- |
| `DOMAIN` | geen | ja | Openbare hostnaam. Caddy vraagt er het certificaat voor aan. |
| `BACKUP_KEEP` | `14` | nee | Aantal back-upsnapshots dat wordt bewaard (positief geheel getal). |
| `BACKUP_HOURS` | `24` | nee | Uren tussen snapshots, 1 tot en met 168. |
| `UPDATE_URL` | zie hierboven | nee | `UPDATE_URL=` zonder waarde schakelt de hint over nieuwe versies uit. |
| `APP_PORT` | `3847` | nee | Alleen met `PROXY=host`: loopbackpoort waarop de app wordt gepubliceerd. |

[`.env.example`](../.env.example) is de sjabloon. Gewoon `docker compose` leest `.env` naast `compose.yaml`. De scripts in `ops/` doen dat bewust niet: ze draaien Compose met `--env-file /dev/null` en halen `DOMAIN` uit hun argumenten en de optionele instellingen uit de omgeving van het commando, bijvoorbeeld `BACKUP_KEEP=30 bash ops/deploy.sh upgrade pairlist tasks.example.org`. Commit `.env` nooit.

`PROXY=host` is ook geen instelling voor `.env`. Het is een omgevingsvariabele van `ops/deploy.sh` die Caddy overslaat (zie hieronder).

## Manieren om uit te rollen {#deployment-options}

De inlogpagina vraagt zoekmachines om haar niet op te nemen (`noindex`), zodat het adres van je server niet in zoekresultaten opduikt. Dit beschermt de server niet; accounts en uitnodigingen doen dat wel.

### Caddy via Compose (standaard) {#caddy-through-compose-default}

Dit is de [Quick start](../README.md#quick-start). Compose draait drie services:

- `app`: de Pairlist-server.
- `backup`: een snapshotlus zonder netwerktoegang.
- `proxy`: Caddy met automatische HTTPS.

Alleen Caddy publiceert poorten (80 en 443). De gegevens staan in het benoemde volume `tasks`, de snapshots in `backups`. Houd de naam van de projectmap tussen de runs gelijk, omdat Compose de volumenamen daarvan afleidt. Alle containers draaien met een alleen-lezen root-bestandssysteem, zonder Linux-capabilities (Caddy houdt de capability om poorten 80 en 443 te binden) en met `no-new-privileges`.

### Bestaande nginx op de host {#existing-nginx-on-the-host}

Zijn de poorten 80 en 443 op de host al in gebruik, sla Caddy dan over en publiceer de app alleen op `127.0.0.1:3847`:

```sh
PROXY=host bash ops/deploy.sh init pairlist tasks.example.org
```

Gebruik bij elke latere `upgrade` dezelfde `PROXY=host`, anders start het script Caddy, die met nginx botst. [`ops/nginx.conf.example`](../ops/nginx.conf.example) is een volledige vhost met commentaar voor deze opzet: omleiding van HTTP naar HTTPS, TLS, een requestlimiet van 8 MB voor bijlagen, proxytime-outs van 60 s en `X-Forwarded-For` overschreven met het adres van de client. [operations.md](operations.md#nginx-on-the-host) beschrijft de installatie stap voor stap, inclusief het certificaat. Zonder de scripts gebruik je `docker compose -f compose.yaml -f ops/host-proxy.yaml up -d --build app backup`.

### Slechts één vertrouwde proxy {#one-trusted-proxy-only}

De app is ontworpen voor gebruik achter precies één reverse proxy (Caddy of nginx). Met `TRUST_PROXY=1` gebruikt hij de laatste waarde van `X-Forwarded-For` als clientadres voor de limiet op inlogpogingen. Staat er een tweede proxy of een CDN voor, dan ziet de app het adres van die proxy en deelt iedereen één limiet. Stel de poort van de app nooit rechtstreeks bloot aan internet als `TRUST_PROXY=1` is ingesteld.

### Automatische deploys {#automatic-deploys}

De workflow in `.github/workflows/check.yml` kan `main` via SSH deployen nadat de controles zijn geslaagd. Hij doet niets tenzij het repository-secret `DEPLOY_HOST` is ingesteld, dus forks merken er niets van. Zie [operations.md](operations.md#automatic-deploys-from-github).

### Zonder Docker {#without-docker}

Productie zonder Docker is geen ondersteunde opzet, en deze repository bevat geen systemd-unit of iets dergelijks. Wil je het toch, dan heb je nodig:

- Node 24 en `pnpm install --prod --frozen-lockfile`.
- Een beschrijfbare map voor `DATA` waarvan je zelf back-ups maakt. De back-upservice bestaat alleen in Compose.
- Een proxy ervoor die TLS afhandelt. De app spreekt gewoon HTTP, en zonder `INSECURE=1` zet hij `Secure`-cookies, die de browser alleen via HTTPS bewaart.

Start de server met `node server/index.js` (of `pnpm start`) en stel `TRUST_PROXY=1` alleen in zoals hierboven beschreven. De server stopt netjes bij `SIGTERM` en `SIGINT`, en `GET /` werkt als health check.

### Cloudflare Workers {#cloudflare-workers}

Deploy met de knop **Deploy to Cloudflare** of vanuit een kloon; beide staan beschreven in de [Cloudflare quick start](../README.md#on-cloudflare-workers). Het bestand `wrangler.jsonc` in de hoofdmap configureert de Worker, de statische bestanden en een Durable Object met SQLite-opslag voor je gegevens. De knop kopieert de repository naar je GitHub-account en koppelt die kopie aan Workers Builds, zodat elke push opnieuw deployt. Het verplichte secret leest hij uit `.dev.vars.example` en de beschrijving ervan uit `cloudflare.bindings` in `package.json`.

- **`ADMIN_TOKEN`** is een verplicht Worker-secret. Gebruik een sterke willekeurige waarde. Zolang er geen account bestaat, vraagt de app erom als installatiewachtwoord om het eerste account aan te maken. Het beveiligt ook de [beheerdersverzoeken](operations.md#first-invitation-and-password-recovery). Exporteer het bij de eerste deploy in je shell en geef `--secrets-file .dev.vars.example` mee, zodat Wrangler het met de Worker uploadt. Op een al uitgerolde Worker stel je het in of vervang je het met `pnpm exec wrangler secret put ADMIN_TOKEN` vanuit de checkout. Zie [Cloudflare's secret setup](https://developers.cloudflare.com/workers/configuration/secrets/#secrets-on-deployed-workers).
- **`CONTACT`** is optioneel en staat niet in het installatieformulier. Wil je het instellen, voeg het dan toe aan `wrangler.jsonc` onder `vars`. Gebruik een `https:`-URL of een `mailto:`-adres als contact voor web push. Ontbreekt de waarde, is ze leeg of ongeldig (een ongeldige waarde wordt als waarschuwing gelogd), dan gebruikt Pairlist de HTTPS-origin van het eerste verzoek aan de app, slaat die op in de database en blijft die gebruiken, ook na een herstart.
- **`UPDATE_URL`** is een variabele in `wrangler.jsonc` onder `vars`, met dezelfde betekenis als bij Node. Het installatieformulier heeft een waarde nodig, dus laat hem daar staan. Wil je de hint over nieuwe versies uitschakelen, zet hem dan in `wrangler.jsonc` op `""` en deploy opnieuw.
- **Workers Free en Workers Paid** ondersteunen allebei de SQLite-opslag die Pairlist gebruikt. Free heeft een daglimiet voor requests en een kleiner CPU-budget voor de Worker. Het Durable Object heeft eigen limieten voor requests, actieve duur en opslag. Geopende clients gebruiken long polling, waardoor het object actief blijft. Paid verhoogt de limieten en kan kosten rekenen voor gebruik boven de inbegrepen hoeveelheden. Zie [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) en [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/).
- **Eigen domein.** Begin met het `workers.dev`-adres dat Wrangler toont. Wil je een hostnaam in een actieve Cloudflare-zone koppelen, voeg die dan als Custom Domain toe in `wrangler.jsonc` onder `routes`, bijvoorbeeld `"routes": [{ "pattern": "tasks.example.org", "custom_domain": true }]`, en deploy opnieuw. Cloudflare maakt het DNS-record en het TLS-certificaat aan. Zie [Cloudflare Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
- **Spraakinvoer.** Gebruik een spraakaanbieder die de uitgerolde Worker via internet kan bereiken. Een aanbieder die alleen in je lokale netwerk bereikbaar is, werkt met Node in dat netwerk.

Voor lokale ontwikkeling exporteer je een test-`ADMIN_TOKEN` en draai je `pnpm run cf:dev`. Je kunt ook een lokaal bestand `.dev.vars` gebruiken op basis van [`.dev.vars.example`](../.dev.vars.example). Git negeert `.dev.vars`.

## Servercommando’s {#server-commands}

Voer deze uit op de Node-server. Zet er bij Docker `docker compose exec -T app` voor. Gebruik bij Cloudflare het [beheerdersendpoint](operations.md#first-invitation-and-password-recovery).

| Commando | Wat het doet |
| --- | --- |
| `node server/index.js invite` | Toont een eenmalige uitnodigingscode, 24 uur geldig. |
| `node server/index.js recover USERNAME` | Toont een wachtwoordherstelcode voor dat account, 15 minuten geldig. |

## Spraakinvoer {#voice-input}

Spraakinvoer stuurt een opname naar een spraakdienst en krijgt de taken terug. Pairlist werkt met elke dienst die een OpenAI-compatibele API aanbiedt. OpenRouter en de aanbevolen modellen zijn al ingevuld in het formulier; de functie blijft verborgen tot het formulier één keer is opgeslagen.

Log in met het eerste account en open **Spraakinvoer** in het accountmenu (in de Android-app onder je gebruikersnaam). De instellingen gelden voor alle accounts op de server.

| Veld | Betekenis |
| --- | --- |
| **Basis-URL** | Het API-adres tot en met de versie, bijvoorbeeld `https://openrouter.ai/api/v1` of `https://api.openai.com/v1`. Pairlist voegt `/audio/transcriptions` en `/chat/completions` toe. Bij Node is `http:` toegestaan voor een dienst in je eigen netwerk. Gebruik bij Cloudflare een aanbieder die via internet bereikbaar is. |
| **API-sleutel** | Wordt verstuurd als `Authorization: Bearer`. Is er een sleutel opgeslagen, dan maakt het veld plaats voor een regel met **Opgeslagen**, met **Vervangen** om een nieuwe sleutel in te voeren en **Verwijderen** om hem bij het opslaan te wissen. Een nieuw adres op een andere host wist de opgeslagen sleutel, tenzij je er opnieuw een invoert; de regel meldt dat voordat je opslaat. Een lokale dienst zonder sleutel werkt ook. |
| **Modellen** | Bij een OpenRouter-adres kies je een van de onderstaande combinaties of **Eigen modellen**. De twee modelvelden verschijnen alleen bij **Eigen modellen**, en bij elk ander adres altijd, omdat de suggesties model-ID’s van OpenRouter zijn. Kies je eerst een suggestie, dan worden de velden ingevuld, zodat je die waarden als uitgangspunt voor je eigen modellen kunt gebruiken. |
| **Transcriptiemodel (optioneel)** | Een spraak-naar-tekstmodel zoals `mistralai/voxtral-mini-transcribe-3-0` op OpenRouter of `whisper-1` bij OpenAI. Pairlist haalt eerst het transcript op en stuurt de tekst daarna naar het taakmodel. |
| **Taakmodel** | Een chatmodel dat van het transcript taken maakt. Zonder transcriptiemodel krijgt het de opname zelf als audio in WebM, Ogg, MP4 of M4A, dus het moet audio in deze formaten begrijpen, zoals `xiaomi/mimo-v2.6-flash` op OpenRouter. De eigen chatmodellen van OpenAI accepteren alleen WAV en MP3: stel bij OpenAI een transcriptiemodel in. |

De suggesties voor OpenRouter, in december 2026 getest met een Duitse opname:

| Suggestie | Transcriptiemodel | Taakmodel | Opmerkingen |
| --- | --- | --- | --- |
| Aanbevolen | `mistralai/voxtral-mini-transcribe-3-0` | `anthropic/claude-haiku-5.5` | Het nauwkeurigst; laat stopwoorden weg. Ongeveer 5 seconden en een tiende cent per opname. |
| Goedkoopst | `nvidia/nemotron-3.5-transcribe` | `xiaomi/mimo-v2.6-flash` | Ongeveer een derde van de kosten; kiest af en toe op de gok een project dat niet is genoemd. |
| Eén stap | (leeg) | `xiaomi/mimo-v2.6-flash` | Het taakmodel luistert zelf. Trager, en stopwoorden kunnen in titels belanden. |

Modelnamen veranderen vaak. Haal ze uit de modellenlijst van je aanbieder; bij OpenRouter kun je die filteren op invoermodaliteit (audio) en uitvoer (transcription).

Zo werkt het: de browser of app neemt op (WebM, Ogg of MP4 in de browser, MP4/AAC op Android) en stuurt de opname naar je server, die haar doorstuurt naar de dienst. Beide aanroepen samen mogen tot 55 seconden duren, wat onder de time-outs van 60 seconden in het nginx-voorbeeld blijft. Een opname mag tot 5 MiB groot zijn, ruim voldoende voor de 5 minuten die een client opneemt. Elk account kan 6 herkenningen per minuut starten. De kosten hangen af van je aanbieder.

Wat je server verlaat: de opname of het transcript ervan, de huidige datum en tijd, en de namen van de projecten, secties, personen en labels van het account, zodat de dienst ze kan toewijzen. Kies een aanbieder waarvan je het gegevensbeleid accepteert. Bij OpenRouter kun je je account beperken tot aanbieders die geen gegevens bewaren (Zero Data Retention). Bij sommige modellen krijg je dan foutcode 424, omdat geen van hun aanbieders daaraan voldoet; dat gold in december 2026 voor de Gemini-modellen van Google. De drie suggesties werken ermee.

## Benodigd geheugen en schijfruimte {#resource-needs}

Reken op ongeveer 1 GiB RAM voor een kleine Node-server. Bij elke inlog wordt het wachtwoord met scrypt gehasht (ongeveer 128 MiB per berekening, hoogstens twee tegelijk). De database groeit met bijlagen, die erin worden opgeslagen (tot 5 MiB per stuk). Houd schijfruimte vrij voor de database, elke bewaarde snapshot en één tijdelijke kopie.
