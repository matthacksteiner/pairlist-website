<!-- 0656eff6a34c -->

# Pairlist beheren

Voer commando’s uit vanuit de hoofdmap van het project. Voor Docker gebruik je een vertrouwde Linux-host met Bash en een versie van Docker Compose die `up --wait` ondersteunt. De Docker-voorbeelden gebruiken het project `pairlist` en de hostnaam `tasks.example.org`. Vul je eigen waarden in. Laat maar één persoon tegelijk uitrollen.

## Snel aan de slag (Docker Compose met Caddy) {#quick-start-docker-compose-with-caddy}

Je hebt een host met Docker nodig, een DNS-record voor je hostnaam dat ernaar verwijst en vrije poorten 80 en 443 (Caddy haalt en vernieuwt het certificaat zelf).

```sh
git clone https://github.com/matthacksteiner/pairlist.git && cd pairlist
cp .env.example .env        # zet daarna DOMAIN=tasks.example.org in .env
docker compose up -d --build
docker compose ps           # app en backup worden healthy, proxy draait
```

Zonder `DOMAIN` stopt Compose met `required variable DOMAIN is missing a value`. De stack heeft drie services: `app`, `backup` (snapshotlus zonder netwerk) en `proxy` (Caddy). Alleen Caddy publiceert poorten. De gegevens staan in het benoemde volume `tasks`, de snapshots in `backups`.

Wil je de app zonder domein of TLS op je eigen computer proberen, gebruik dan geen Compose: voer `pnpm install && pnpm dev` uit (gewoon HTTP op `127.0.0.1:3847`, gegevens in `./data`).

### Welke commando’s `.env` lezen {#which-commands-read-env}

- Gewoon `docker compose up`, `ps` en `logs` in de hoofdmap lezen `.env` uit de projectmap.
- `ops/deploy.sh` en `ops/smoke.sh` doen dat niet. Ze draaien Compose met `--env-file /dev/null`, zodat een verdwaalde `.env` geen uitrol in productie kan veranderen. `DOMAIN` komt uit de argumenten. `BACKUP_KEEP`, `BACKUP_HOURS`, `APP_PORT` en `PROXY` komen uit de omgeving van het commando, bijvoorbeeld `BACKUP_KEEP=30 bash ops/deploy.sh upgrade pairlist tasks.example.org`. Geef afwijkende opties bij elke uitrol mee.
- `ops/ship.sh` (de hook voor automatisch deployen) leest `.env` ook niet. Het leest `/etc/pairlist-deploy.env` (zie hieronder).

Alle variabelen staan in `.env.example`. Kies per host één werkwijze, gewoon Compose of `ops/deploy.sh`, en gebruik daarna steeds dezelfde projectnaam (`docker compose ls`).

## Uitrollen met de scripts {#deployment-with-the-scripts}

Bewaar een versleutelde kopie van de vorige gegevens en release buiten de host. Zorg voor voldoende vrije schijfruimte, DNS die naar de VPS verwijst, poorten 80 en 443 beschikbaar voor Caddy en uitgaande toegang voor certificaten, meldingen en de hint over nieuwe versies. Gebruik de volledige release, inclusief ops/, public/, server/ en het pnpm-lockfile.

Voor een eerste installatie voer je `bash ops/deploy.sh init pairlist tasks.example.org` uit. Init stopt als er al containers zijn of als het standaardvolume tasks al bestaat. Bij een bestaande, draaiende installatie controleer je de oorspronkelijke projectnaam met `docker compose ls` en voer je het volgende uit in een onderhoudsvenster.

```sh
bash ops/deploy.sh upgrade pairlist tasks.example.org
```

De upgrade controleert het projectvolume en het domein van de draaiende app, bouwt beide images en maakt dan een gecontroleerde online snapshot voordat de containers worden vervangen. Zorg dat niemand de app tijdens upgrades gebruikt, want wijzigingen na de snapshot gaan bij herstel verloren. Een mislukte voorcontrole of back-up stopt de upgrade. Mislukt een health check na het vervangen, bekijk dan de status en logs van de services voordat je het opnieuw probeert of herstelt. Moet de database voor het herstel terug naar een oudere versie, gebruik dan de bijbehorende vorige release en een snapshot van vóór de upgrade.

Controleer de status van de services en het openbare endpoint apart. Dat Compose gereed is, betekent nog niet dat DNS werkt of dat het certificaat is uitgegeven.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml ps
curl --fail --silent --show-error --output /dev/null https://tasks.example.org/
```

### Beveiliging en logs {#hardening-and-logs}

Alle containers hebben een alleen-lezen root-bestandssysteem, alle Linux-capabilities zijn verwijderd en `no-new-privileges` staat aan. `app` en `backup` draaien als de onbevoorrechte gebruiker `node`; afgezien van een tijdelijke `/tmp` in het geheugen schrijft `app` alleen naar `/data` en `backup` alleen naar `/backups`. Caddy draait als root in zijn container en houdt alleen `NET_BIND_SERVICE` voor de poorten 80 en 443. Docker gebruikt de `json-file`-driver en bewaart bij logrotatie per container maximaal 3 logbestanden van 10 MB.

## nginx op de host {#nginx-on-the-host}

Draait op de host al nginx op de poorten 80 en 443, gebruik die dan in plaats van Caddy. Zet `PROXY=host` voor beide deploycommando’s:

```sh
PROXY=host bash ops/deploy.sh init pairlist tasks.example.org
```

Zo wordt Caddy overgeslagen en de app alleen op `127.0.0.1:3847` gepubliceerd (`APP_PORT` wijzigt de poort op de host; pas dan ook de poort in het nginx-bestand aan). Gebruik bij elke latere upgrade dezelfde waarde voor `PROXY`, anders start het script Caddy, die met nginx botst. `PROXY=host` is een omgevingsvariabele van `ops/deploy.sh`, geen instelling in `.env`.

`ops/nginx.conf.example` is een volledige vhost met commentaar: omleiding van HTTP naar HTTPS met ACME-doorgifte, TLS 1.2/1.3, een requestlimiet van 8 MB voor het uploaden van bijlagen, proxytime-outs van 60 s (de long poll op `/api` wordt tot 25 s vastgehouden), `X-Forwarded-For` overschreven met het clientadres en een optionele rate limit op `/api` die standaard is uitgecommentarieerd. Er worden geen beveiligingsheaders toegevoegd: de app stuurt HSTS, CSP en de andere zelf, en ze dubbel versturen is een fout. De app gebruikt long polling over gewoon HTTP, geen WebSockets, dus verder is niets nodig. Stappen bij een indeling zoals in Debian of Ubuntu:

```sh
sudo cp ops/nginx.conf.example /etc/nginx/sites-available/pairlist
sudo sed -i 's/tasks\.example\.org/YOUR.DOMAIN/g' /etc/nginx/sites-available/pairlist
sudo ln -s /etc/nginx/sites-available/pairlist /etc/nginx/sites-enabled/pairlist
```

nginx kan het TLS-blok niet laden voordat het certificaat bestaat. Zet het `server`-blok voor poort 443 in commentaar, voer `sudo nginx -t && sudo systemctl reload nginx` uit, haal het certificaat op, herstel daarna het blok en herlaad opnieuw:

```sh
sudo certbot certonly --webroot -w /var/www/html -d YOUR.DOMAIN
# herstel het 443-blok en dan:
sudo nginx -t && sudo systemctl reload nginx
curl --fail --silent --show-error --output /dev/null https://YOUR.DOMAIN/
```

De app-container stelt `TRUST_PROXY=1` in: hij neemt de laatste waarde van `X-Forwarded-For` als clientadres voor de limiet op inlogpogingen. Dat klopt alleen met precies één proxy ervoor, en nginx moet de header overschrijven zoals in het voorbeeld. Staat er nog een proxy of CDN voor nginx, dan ziet de app het adres daarvan; laat de TLS-verbinding dan ergens anders eindigen of vertrouw niet op limieten per client.

Problemen oplossen:

- 502 Bad Gateway: de app draait niet, is niet healthy of is niet gepubliceerd op de poort waarnaar nginx verwijst. Controleer `docker compose -p pairlist ps` en `curl http://127.0.0.1:3847/` op de host.
- 413 Request Entity Too Large bij uploads: `client_max_body_size` ontbreekt of is te klein (er is ongeveer 8m nodig).
- Live-updates of herinneringen haperen, 504 na een minuut: `proxy_read_timeout` is korter dan de long poll van 25 s, of een andere proxy ervoor heeft een kortere time-out.
- Voor alle gebruikers samen geldt één limiet (het inloggen mislukt bijvoorbeeld voor beide gebruikers tegelijk): de app ziet bij elk verzoek het adres van nginx. nginx stelt `X-Forwarded-For` niet in, of `TRUST_PROXY=1` ontbreekt in de container.
- 429 op `/api` zonder de melding van de app: de optionele `limit_req` van nginx is in werking getreden. Verhoog `rate` en `burst` of verwijder de regel.

## Automatisch deployen vanuit GitHub {#automatic-deploys-from-github}

Nadat de controles op `main` zijn geslaagd, stuurt de job `deploy` in `.github/workflows/check.yml` een `git archive` via SSH naar de host. Hij draait alleen als het repository-secret `DEPLOY_HOST` is ingesteld. In forks en klonen zonder dat secret slaat de job alle stappen over en slaagt hij. De andere secrets zijn `DEPLOY_SSH_KEY` en `DEPLOY_KNOWN_HOSTS`, en de SSH-gebruiker op de host is `agent`. Het joblog toont de uitvoer van de deploy op de host zonder webadressen en zonder de tekst van curl-fouten, omdat de logs van een openbare repository openbaar zijn.

Op de host is `ops/ship.sh` geïnstalleerd als `/usr/local/bin/pairlist-deploy` met root als eigenaar. Het vervangt de code in `TARGET` en voert daarna de upgrade uit met `PROXY=host`. De deploysleutel in `authorized_keys` heeft `restrict,command="sudo -n /usr/local/bin/pairlist-deploy"`, en een sudoers-regel staat precies dat commando zonder argumenten toe. Omdat sudo het script met een lege omgeving start, leest het zijn instellingen uit het bestand `/etc/pairlist-deploy.env` met root als eigenaar (eigenaar root, niet beschrijfbaar voor groep of anderen, anders weigert het script het):

```sh
DOMAIN=tasks.example.org   # verplicht, er is geen standaardwaarde
PROJECT=pairlist           # standaard pairlist
TARGET=/opt/pairlist       # standaard /opt/pairlist
#BACKUP_KEEP=14            # optioneel, doorgegeven aan ops/deploy.sh
#BACKUP_HOURS=24
#APP_PORT=3847
#UPDATE_URL=               # zonder waarde: geen hint over nieuwe versies
```

Zonder `DOMAIN` stopt het script met een duidelijke melding. Heb je `ops/ship.sh` gewijzigd, kopieer het dan opnieuw naar de host. Een lokale `.env` in `TARGET` blijft bij het synchroniseren van de code behouden.

## Back-upbeleid {#backup-policy}

De back-upservice zonder netwerk koppelt tasks alleen-lezen. Ze controleert elke minuut en begint meteen als er geen actuele back-up is. Met de onlineback-upfunctie van node:sqlite neemt ze alle definitief vastgelegde WAL-wijzigingen in pair.db mee, inclusief de bijlagen in SQLite. Ze zet de kopie om in een zelfstandige database, controleert de integriteit van SQLite, de foreign keys en de vereiste tabellen, en geeft het bestand dan zijn definitieve naam voordat oude snapshots worden opgeruimd. Standaard blijven de 14 nieuwste geslaagde snapshots bewaard, inclusief handmatige en upgradesnapshots. BACKUP_KEEP moet een positief geheel getal zijn. BACKUP_HOURS accepteert 1 tot en met 168 en staat standaard op 24. Een handmatige snapshot laat het interval opnieuw beginnen.

Houd de gezondheid van de back-upcontainer, de vrije ruimte en de back-uplogs in de gaten. Na een fout wordt het na een minuut opnieuw geprobeerd. Ontbreekt een snapshot, of is die ouder dan het interval plus tien minuten, dan mislukt de health probe. Reserveer opslag voor de actieve database, alle bewaarde kopieën en minstens één tijdelijke kopie. Controleer na een onderbroken back-up op achtergebleven .partial-bestanden.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml exec -T backup node ops/backup.mjs once
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml exec -T backup ls -t /backups
```

Het volume `pairlist_backups` is lokaal en niet versleuteld. Beperk de toegang tot Docker en kopieer voltooide `pair-*.db`-bestanden naar versleutelde opslag buiten de host met een eigen bewaarbeleid. Om een voltooide snapshot te exporteren vervang je `FILENAME` door een bestandsnaam zonder pad uit de lijst en gebruik je een afgeschermde, gekoppelde en versleutelde bestemming buiten de host.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml cp backup:/backups/FILENAME /mnt/encrypted-offsite/pairlist/
```

Controleer de kopie en oefen af en toe een herstel. Caddy-volumes en eventuele latere bestanden buiten SQLite moet je apart beschermen. Toon nooit de inhoud van snapshots, neem ze niet op in broncodearchieven en voer op een installatie nooit Compose down uit met verwijdering van volumes.

## Herstellen in een nieuw project {#recover-into-a-fresh-project}

Zorg vóór de overschakeling dat niemand de app meer gebruikt en stop de oude stack. Bewaar de volumes en de broncode. Gebruik de release die bij de snapshot past. Herstel je na verlies van de host, maak dan eerst het externe volume aan met de voltooide snapshot, leesbaar voor de gebruiker `node` van de image. Gebruik voor elk herstel een nieuwe projectnaam. De herstelservice koppelt het oude back-upvolume alleen-lezen en draait zonder netwerk. Ze controleert een tijdelijke kopie voordat ze `pair.db` publiceert en weigert een doel dat de database of de journaalbestanden al bevat.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml stop
env DOMAIN=tasks.example.org SOURCE_VOLUME=pairlist_backups docker compose --env-file /dev/null -p pairlistrecovered -f compose.yaml -f ops/recover.yaml run --build --rm --no-deps -T recover
```

Standaard wordt de nieuwste voltooide snapshot gekozen. Voor een bepaalde versie zet je `node ops/backup.mjs restore FILENAME` achter `recover`, met alleen de bestandsnaam uit de lijst. Mislukt het, laat de oude stack dan intact en zoek de oorzaak. Is het gelukt en wil je weer meldingen versturen en verkeer verwerken, start dan de herstelde stack. Die krijgt nieuwe back-up- en Caddy-volumes. Houd rekening met de tijd voor het uitgeven van het certificaat.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlistrecovered -f compose.yaml up --build -d --wait
```

Controleer HTTPS, de verwachte taken en rechten en de nieuwe snapshot. Gebruik pairlistrecovered als projectnaam bij volgende upgrades. Een herstel zet ook sessies en de status van meldingen terug. Controleer wie toegang heeft en of herinneringen mogelijk opnieuw worden verstuurd voordat je de app weer gebruikt.

## Beheer op Cloudflare {#cloudflare-operations}

Voor het uitrollen en de instellingen van de Worker zie de [Cloudflare quick start](../README.md#on-cloudflare-workers) en de [configuratie](configuration.md#cloudflare-workers).

### Eerste uitnodiging en wachtwoordherstel {#first-invitation-and-password-recovery}

Open bij een nieuwe uitrol de app en maak het eerste account aan met de `ADMIN_TOKEN` als installatiewachtwoord. Bestaat er eenmaal een account, dan kun je met het installatiewachtwoord geen accounts meer aanmaken. Nodig de anderen uit vanuit het eerste account via **Partner uitnodigen**, of met het commando hieronder.

Exporteer de `ADMIN_TOKEN` van de uitgerolde Worker in je shell en vervang de voorbeeldhost door de HTTPS-hostnaam van jouw installatie. De voorbeelden gebruiken `curl --json`, dat een JSON-body met `POST` verstuurt.

```sh
curl -sS --json '{"command":"invite"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Het antwoord is `{"code":"…"}`. De uitnodigingscode is 24 uur geldig en kan één keer worden gebruikt. Open de app en kies **Heb je een uitnodiging? Maak een account aan** om hem te gebruiken.

Vervang `USERNAME` door de accountnaam om een wachtwoordherstelcode uit te geven.

```sh
curl -sS --json '{"command":"recover","name":"USERNAME"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Ook dit geeft `{"code":"…"}` terug. Geef de code vertrouwelijk aan de accounthouder. Hij is 15 minuten geldig onder **Wachtwoord vergeten?**.

Is het Worker-secret niet ingesteld, of ontbreekt het bearertoken of is het onjuist, dan geeft `/admin` een 404. Het endpoint staat tien verzoeken per minuut per clientadres toe (per /64 bij IPv6), mislukte autorisatiepogingen meegeteld. Verdere verzoeken krijgen een 429.

### Cloudflare-gegevens herstellen {#restore-cloudflare-data}

Cloudflare kan de SQLite-database van het Durable Object herstellen naar een moment in de afgelopen 30 dagen. Daarmee wordt de hele database hersteld, inclusief taken, bijlagen, sessies en de status van meldingen. Zet wijzigingen stil terwijl je herstelt en de gegevens controleert. Point-in-time recovery is beschikbaar op uitgerolde Workers. Zie [Cloudflare's SQLite recovery documentation](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/#pitr-point-in-time-recovery-api).

Stuur `at` als Unix-tijdstempel in milliseconden. Dit voorbeeld herstelt naar ongeveer een minuut geleden. Een net aangemaakte database heeft voor haar eerste minuten mogelijk geen geschiedenis. Weigert Cloudflare een tijdstip, dan antwoordt `/admin` met HTTP 400, `{"error":"Cannot restore: …"}` en de reden van Cloudflare.

```sh
curl -sS --json "{\"command\":\"restore\",\"at\":$(node -p 'Date.now() - 60000')}" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Bewaar de `undo`-bookmark uit het antwoord `{"undo":"…"}`. Het Durable Object sluit ongeveer een seconde na het antwoord af en laadt de herstelde database bij de volgende start. Geef het even de tijd om af te sluiten en wacht dan tot `/admin` weer antwoordt voordat je de gegevens in de app controleert. Stuur `{}` met dezelfde autorisatieheader om te controleren of het klaar is. Verwacht HTTP 400 met `{"error":"Invalid request"}`.

Wil je het herstel na het controleren van de gegevens terugdraaien, stuur dan de bewaarde `undo`-waarde als `bookmark`.

```sh
curl -sS --json '{"command":"restore","bookmark":"UNDO_BOOKMARK"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Wacht op de herstart en controleer de gegevens opnieuw. Ook het terugdraaien geeft een `undo`-bookmark terug voor de toestand die is vervangen.

### Een installatie op Cloudflare bijwerken {#update-a-cloudflare-deployment}

Heb je met de knop gedeployd, merge dan de nieuwe Pairlist-versie van `https://github.com/matthacksteiner/pairlist` in de kopie in je GitHub-account en push die. Workers Builds deployt daarna de nieuwe versie. Laat de naam van de Worker in `wrangler.jsonc` ongewijzigd, zodat de installatie haar bestaande database blijft gebruiken.

Heb je vanuit een kloon gedeployd, voer dan vanuit die checkout `git pull`, `pnpm install --frozen-lockfile` en `pnpm exec wrangler deploy` uit. Houd de naam van de Worker en het account gelijk, zodat de installatie haar bestaande database blijft gebruiken. Wrangler behoudt het uitgerolde secret `ADMIN_TOKEN`.

## Lokale verificatie en runtime-upgrades {#local-verification-and-runtime-upgrades}

Voer `bash ops/smoke.sh` uit op een ontwikkelmachine met Docker. Het gebruikt unieke projectnamen, intern netwerkverkeer, synthetische gegevens en aparte volumes. De proxy wordt nooit gestart. CI controleert daarnaast de shellsyntaxis van de ops-scripts en voert `nginx -t` uit op `ops/nginx.conf.example`. De test wacht op een automatische back-up, voegt een testrecord toe, maakt handmatige en upgradeback-ups, controleert dat er twee worden bewaard, verwijdert het testrecord in de bron, herstelt naar een ander project, controleert dat overschrijven wordt geweigerd, wacht tot de app healthy is en leest het herstelde testrecord. Bij het opruimen worden beide tijdelijke projecten en hun volumes verwijderd.

Docker en de primaire CI-job zijn vastgezet op Node 24.24.0. Omdat node:sqlite kan veranderen, voert CI de applicatietests en de geïsoleerde hersteloefening ook uit met de nieuwste patch van Node 24 in een wegwerpcheckout. Voordat je de vastgezette versie wijzigt, pas je Dockerfile en de workflow samen aan, draai je beide jobs opnieuw en oefen je migraties met een geschoonde fixture van een vorige versie. De synthetische hersteltest alleen bewijst geen compatibiliteit met elke historische database.
