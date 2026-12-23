<!-- 0656eff6a34c -->

# Gestione di Pairlist

Esegui i comandi dalla radice del progetto. Per Docker usa un host Linux fidato con Bash e una versione di Docker Compose che supporti `up --wait`. Gli esempi con Docker usano il progetto `pairlist` e il nome host `tasks.example.org`. Sostituiscili con i tuoi valori. Fai lavorare una sola persona alla volta sul deploy.

## Avvio rapido (Docker Compose con Caddy) {#quick-start-docker-compose-with-caddy}

Ti servono un host con Docker, un record DNS per il tuo nome host che punti a quell’host e le porte 80 e 443 libere (Caddy ottiene e rinnova da sé il certificato).

```sh
git clone https://github.com/matthacksteiner/pairlist.git && cd pairlist
cp .env.example .env        # poi imposta DOMAIN=tasks.example.org in .env
docker compose up -d --build
docker compose ps           # app e backup diventano healthy, proxy è in esecuzione
```

Senza `DOMAIN`, Compose si ferma con `required variable DOMAIN is missing a value`. Lo stack ha tre servizi: `app`, `backup` (ciclo di snapshot isolato dalla rete) e `proxy` (Caddy). Solo Caddy pubblica porte. I dati si trovano nel volume con nome `tasks`, gli snapshot in `backups`.

Per provare l’app sul tuo computer senza dominio né TLS, non usare Compose: esegui `pnpm install && pnpm dev` (HTTP in chiaro su `127.0.0.1:3847`, dati in `./data`).

### Quali comandi leggono `.env` {#which-commands-read-env}

- I semplici `docker compose up`, `ps` e `logs` nella radice del progetto leggono `.env` dalla cartella del progetto.
- `ops/deploy.sh` e `ops/smoke.sh` no. Avviano Compose con `--env-file /dev/null`, così un `.env` dimenticato non può modificare un deploy di produzione. `DOMAIN` arriva dagli argomenti. `BACKUP_KEEP`, `BACKUP_HOURS`, `APP_PORT` e `PROXY` arrivano dall’ambiente del comando, per esempio `BACKUP_KEEP=30 bash ops/deploy.sh upgrade pairlist tasks.example.org`. Le opzioni diverse da quelle predefinite vanno indicate a ogni deploy.
- Neanche `ops/ship.sh` (l’hook del deploy automatico) legge `.env`. Legge `/etc/pairlist-deploy.env` (vedi sotto).

Tutte le variabili sono elencate in `.env.example`. Scegli un solo modo di gestire l’host, Compose direttamente o `ops/deploy.sh`, e in seguito usa sempre lo stesso nome di progetto (`docker compose ls`).

## Deploy con gli script {#deployment-with-the-scripts}

Conserva una copia cifrata, fuori dall’host, dei dati e della versione precedenti. Assicurati di avere spazio libero a sufficienza, il DNS che punta al VPS, le porte 80 e 443 disponibili per Caddy e l’accesso in uscita per i certificati, le notifiche e l’avviso di nuove versioni. Usa la versione completa, compresi ops/, public/, server/ e il lockfile di pnpm.

Per la prima installazione, esegui `bash ops/deploy.sh init pairlist tasks.example.org`. Init si rifiuta di procedere se esistono già dei container o il volume predefinito tasks. Per un’installazione già in funzione, verifica il nome originale del progetto con `docker compose ls` ed esegui il comando seguente durante una finestra di manutenzione.

```sh
bash ops/deploy.sh upgrade pairlist tasks.example.org
```

L’aggiornamento verifica il volume del progetto e il dominio dell’app in esecuzione, costruisce entrambe le immagini e poi crea uno snapshot online verificato prima di sostituire i container. Sospendi l’attività degli utenti durante gli aggiornamenti, perché le scritture successive allo snapshot non sono incluse nello snapshot e quindi non vengono recuperate in caso di ripristino. Se un controllo preliminare o il backup falliscono, l’aggiornamento si ferma. Se dopo la sostituzione fallisce un controllo di stato, esamina lo stato dei servizi e i log prima di riprovare o ripristinare. Se il ripristino richiede di tornare a un database precedente, usa la versione precedente corrispondente e uno snapshot creato prima dell’aggiornamento.

Controlla separatamente lo stato dei servizi e l’endpoint pubblico. Il fatto che Compose segnali i servizi pronti non dimostra che DNS e certificato siano a posto.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml ps
curl --fail --silent --show-error --output /dev/null https://tasks.example.org/
```

### Protezione e log {#hardening-and-logs}

Tutti i container hanno il file system radice in sola lettura, tutte le capability di Linux rimosse e `no-new-privileges`. `app` e `backup` girano con l’utente senza privilegi `node`; a parte una `/tmp` temporanea in memoria, `app` scrive solo in `/data` e `backup` solo in `/backups`. Caddy gira come root nel suo container e conserva solo `NET_BIND_SERVICE` per le porte 80 e 443. I log usano il driver `json-file` di Docker, con rotazione su 3 file da 10 MB per container.

## Nginx sull’host {#nginx-on-the-host}

Se sull’host nginx occupa già le porte 80 e 443, usalo al posto di Caddy. Anteponi `PROXY=host` a entrambi i comandi di deploy:

```sh
PROXY=host bash ops/deploy.sh init pairlist tasks.example.org
```

In questo modo Caddy viene escluso e l’app è pubblicata solo su `127.0.0.1:3847` (`APP_PORT` cambia la porta dell’host; in quel caso cambiala anche nel file di nginx). Usa sempre lo stesso valore di `PROXY` per ogni aggiornamento successivo, altrimenti lo script avvia Caddy, che va in conflitto con nginx. `PROXY=host` è una variabile d’ambiente di `ops/deploy.sh`, non un’impostazione di `.env`.

`ops/nginx.conf.example` è un vhost completo e commentato: reindirizzamento da HTTP a HTTPS con passaggio per ACME, TLS 1.2/1.3, limite di 8 MB per ogni richiesta di caricamento degli allegati, timeout del proxy di 60 s (il long poll su `/api` resta aperto fino a 25 s), `X-Forwarded-For` sovrascritto con l’indirizzo del client e un limite di frequenza facoltativo su `/api`, commentato per impostazione predefinita. Non aggiunge header di sicurezza: HSTS, CSP e gli altri li invia già l’app, e duplicarli è un errore. L’app usa il long polling su HTTP semplice, senza WebSocket, quindi non serve altro. Passaggi per una struttura tipo Debian o Ubuntu:

```sh
sudo cp ops/nginx.conf.example /etc/nginx/sites-available/pairlist
sudo sed -i 's/tasks\.example\.org/YOUR.DOMAIN/g' /etc/nginx/sites-available/pairlist
sudo ln -s /etc/nginx/sites-available/pairlist /etc/nginx/sites-enabled/pairlist
```

Nginx non può caricare il blocco TLS finché il certificato non esiste. Commenta il blocco `server` della porta 443, esegui `sudo nginx -t && sudo systemctl reload nginx`, ottieni il certificato, poi ripristina il blocco e ricarica di nuovo:

```sh
sudo certbot certonly --webroot -w /var/www/html -d YOUR.DOMAIN
# ripristina il blocco 443, poi:
sudo nginx -t && sudo systemctl reload nginx
curl --fail --silent --show-error --output /dev/null https://YOUR.DOMAIN/
```

Il container dell’app imposta `TRUST_PROXY=1`: usa l’ultima voce di `X-Forwarded-For` come indirizzo del client per il limite sui tentativi di accesso. È corretto solo se davanti c’è esattamente un proxy, e nginx deve sovrascrivere l’header come nell’esempio. Con un altro proxy o una CDN davanti a nginx, l’app vede invece l’indirizzo di quel proxy; in quel caso configura diversamente la terminazione oppure non fare affidamento sui limiti per client.

Risoluzione dei problemi:

- 502 Bad Gateway: l’app non è in esecuzione, non è nello stato healthy o non è pubblicata sulla porta a cui punta nginx. Controlla `docker compose -p pairlist ps` e `curl http://127.0.0.1:3847/` sull’host.
- 413 Request Entity Too Large durante il caricamento: `client_max_body_size` manca o è troppo piccolo (servono circa 8m).
- Gli aggiornamenti in tempo reale o i promemoria si bloccano, 504 dopo un minuto: `proxy_read_timeout` è inferiore ai 25 s del long poll, oppure un altro proxy davanti ha un timeout più breve.
- Il limite di frequenza colpisce tutti insieme (per esempio l’accesso fallisce per entrambi gli utenti contemporaneamente): l’app vede l’indirizzo di nginx per ogni richiesta. Nginx non imposta `X-Forwarded-For`, oppure nel container manca `TRUST_PROXY=1`.
- 429 su `/api` senza il messaggio dell’app: è scattato il `limit_req` facoltativo di nginx. Aumenta `rate` e `burst` oppure rimuovilo.

## Deploy automatici da GitHub {#automatic-deploys-from-github}

Dopo il superamento dei controlli su `main`, il job `deploy` in `.github/workflows/check.yml` invia un `git archive` via SSH all’host. Parte solo se il secret del repository `DEPLOY_HOST` è impostato. Nei fork e nei cloni che non ce l’hanno, il job salta tutti i passaggi e risulta completato con successo. Gli altri secret sono `DEPLOY_SSH_KEY` e `DEPLOY_KNOWN_HOSTS`, e l’utente SSH sull’host è `agent`. Il log del job mostra l’output del deploy sull’host senza indirizzi web e senza il testo degli errori di curl, perché i log di un repository pubblico sono pubblici.

Sull’host, `ops/ship.sh` è installato come `/usr/local/bin/pairlist-deploy`, di proprietà di root, e sostituisce il codice in `TARGET` prima di eseguire l’aggiornamento con `PROXY=host`. La chiave di deploy in `authorized_keys` ha l’opzione `restrict,command="sudo -n /usr/local/bin/pairlist-deploy"`, e una regola di sudoers consente esattamente quel comando senza argomenti. Poiché sudo avvia lo script con un ambiente vuoto, lo script legge le impostazioni dal file `/etc/pairlist-deploy.env`, di proprietà di root (proprietario root, non scrivibile dal gruppo né da altri, altrimenti lo script lo rifiuta):

```sh
DOMAIN=tasks.example.org   # obbligatorio, non c’è un valore predefinito
PROJECT=pairlist           # predefinito: pairlist
TARGET=/opt/pairlist       # predefinito: /opt/pairlist
#BACKUP_KEEP=14            # facoltativo, passato a ops/deploy.sh
#BACKUP_HOURS=24
#APP_PORT=3847
#UPDATE_URL=               # senza valore: nessun avviso di nuove versioni
```

Senza `DOMAIN` lo script si ferma con un messaggio chiaro. Dopo aver modificato `ops/ship.sh`, copialo di nuovo sull’host. Un `.env` locale in `TARGET` non viene toccato dalla sincronizzazione del codice.

## Politica di backup {#backup-policy}

Il servizio di backup, isolato dalla rete, monta il volume tasks in sola lettura. Controlla ogni minuto e parte subito se non esiste un backup aggiornato. Usa il backup online di node:sqlite per acquisire le modifiche WAL già confermate in pair.db, compresi gli allegati salvati in SQLite. Converte la copia in un database autonomo, controlla l’integrità del database SQLite, le chiavi esterne e le tabelle richieste, poi la rinomina nella posizione definitiva prima di eliminare quelle vecchie. Per impostazione predefinita conserva i 14 snapshot riusciti più recenti, compresi quelli manuali e quelli creati dagli aggiornamenti. BACKUP_KEEP deve essere un intero positivo. BACKUP_HOURS accetta valori da 1 a 168 e vale 24 per impostazione predefinita. Uno snapshot manuale fa ripartire l’intervallo.

Tieni sotto controllo lo stato del container di backup, lo spazio libero e i log dei backup. In caso di errore, il servizio riprova dopo un minuto. Il controllo di stato fallisce se manca uno snapshot o se la sua età supera l’intervallo previsto di oltre dieci minuti. Prevedi spazio per il database attivo, per tutte le copie conservate e per almeno una copia di lavoro temporanea. Dopo un backup interrotto, controlla i file .partial abbandonati.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml exec -T backup node ops/backup.mjs once
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml exec -T backup ls -t /backups
```

Il volume `pairlist_backups` è locale e non cifrato. Limita l’accesso a Docker e replica i file `pair-*.db` completati su un archivio cifrato fuori dall’host, con una conservazione indipendente. Per esportare uno snapshot completato, sostituisci `FILENAME` con un nome di file preso dall’elenco e usa come destinazione un archivio privato, cifrato, montato e fuori dall’host.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml cp backup:/backups/FILENAME /mnt/encrypted-offsite/pairlist/
```

Verifica la copia e prova periodicamente un ripristino. I volumi di Caddy e gli eventuali file futuri al di fuori di SQLite vanno protetti a parte. Non visualizzare mai il contenuto degli snapshot, non includerli in archivi del codice sorgente e non eseguire Compose down con eliminazione dei volumi su un’installazione in uso.

## Ripristino in un nuovo progetto {#recover-into-a-fresh-project}

Ferma l’attività e il vecchio stack prima del passaggio. Conserva i suoi volumi e il codice. Usa la versione corrispondente allo snapshot. Se stai ripristinando dopo la perdita dell’host, crea prima il volume esterno con lo snapshot completato, leggibile dall’utente `node` dell’immagine. Usa un nuovo nome di progetto per ogni ripristino. Il servizio di ripristino monta il vecchio volume di backup in sola lettura e gira senza rete. Verifica una copia temporanea prima di pubblicare `pair.db` e rifiuta una destinazione che contiene già il database o i suoi file journal.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml stop
env DOMAIN=tasks.example.org SOURCE_VOLUME=pairlist_backups docker compose --env-file /dev/null -p pairlistrecovered -f compose.yaml -f ops/recover.yaml run --build --rm --no-deps -T recover
```

Per impostazione predefinita viene scelto lo snapshot completato più recente. Per una versione specifica aggiungi `node ops/backup.mjs restore FILENAME` dopo `recover`, usando solo il nome di file riportato nell’elenco. Se fallisce, lascia intatto il vecchio stack e indaga. Se riesce, quando vuoi riattivare le notifiche e servire il traffico, avvia lo stack ripristinato. Riceve nuovi volumi per i backup e per Caddy. Tieni conto del tempo necessario a emettere il certificato.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlistrecovered -f compose.yaml up --build -d --wait
```

Verifica HTTPS, le attività e i permessi previsti e il nuovo snapshot. Per gli aggiornamenti successivi usa pairlistrecovered come nome del progetto. Un ripristino riporta indietro anche le sessioni e lo stato delle notifiche. Prima di riprendere l’uso, controlla gli accessi e considera che alcuni promemoria potrebbero ripetersi.

## Gestione su Cloudflare {#cloudflare-operations}

Per il deploy e le impostazioni del Worker, vedi l’[avvio rapido per Cloudflare](../README.md#on-cloudflare-workers) e la [configurazione](configuration.md#cloudflare-workers).

### Primo invito e recupero della password {#first-invitation-and-password-recovery}

In una nuova installazione, apri l’app e crea il primo account usando l’`ADMIN_TOKEN` come password di configurazione. Quando esiste un account, la password di configurazione non ne crea più. Invita gli altri dal primo account con **Invita il partner**, oppure con il comando qui sotto.

Esporta nella shell l’`ADMIN_TOKEN` del Worker distribuito e sostituisci l’host di esempio con il nome host HTTPS della tua installazione. Gli esempi usano `curl --json`, che invia un corpo JSON con `POST`.

```sh
curl -sS --json '{"command":"invite"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

La risposta è `{"code":"…"}`. Il codice di registrazione vale 24 ore e si può usare una sola volta. Per usarlo, apri l’app e scegli **Hai un invito? Crea un account**.

Per creare un codice di recupero della password, sostituisci `USERNAME` con il nome dell’account.

```sh
curl -sS --json '{"command":"recover","name":"USERNAME"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Anche questo restituisce `{"code":"…"}`. Consegna il codice in privato a chi possiede l’account. Vale 15 minuti e si inserisce in **Password dimenticata?**.

Se il secret del Worker non è impostato o il token bearer manca o è errato, `/admin` risponde 404. L’endpoint consente dieci richieste al minuto per indirizzo del client (per /64 con IPv6), compresi i tentativi di autorizzazione falliti. Le richieste successive ricevono 429.

### Ripristinare i dati su Cloudflare {#restore-cloudflare-data}

Cloudflare può riportare il database SQLite del Durable Object a un momento qualsiasi degli ultimi 30 giorni. Viene ripristinato l’intero database, compresi attività, allegati, sessioni e stato delle notifiche. Sospendi le modifiche mentre ripristini e verifichi i dati. Il ripristino a un momento preciso è disponibile sui Worker distribuiti. Vedi la [documentazione di Cloudflare sul ripristino di SQLite](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/#pitr-point-in-time-recovery-api).

Invia `at` come timestamp Unix in millisecondi. Questo esempio torna a circa un minuto fa. Un database appena creato può non avere una cronologia per i primi minuti. Quando Cloudflare rifiuta un orario, `/admin` risponde HTTP 400 con `{"error":"Cannot restore: …"}` e il motivo indicato da Cloudflare.

```sh
curl -sS --json "{\"command\":\"restore\",\"at\":$(node -p 'Date.now() - 60000')}" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Salva il segnalibro `undo` della risposta `{"undo":"…"}`. Il Durable Object si spegne circa un secondo dopo la risposta e carica il database ripristinato al riavvio successivo. Dagli un momento per spegnersi, poi aspetta che `/admin` risponda di nuovo prima di controllare i dati nell’app. Per verificare che sia pronto, invia `{}` con lo stesso header di autorizzazione. La risposta attesa è HTTP 400 con `{"error":"Invalid request"}`.

Se dopo aver controllato i dati devi annullare il ripristino, invia come `bookmark` il valore `undo` salvato.

```sh
curl -sS --json '{"command":"restore","bookmark":"UNDO_BOOKMARK"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Aspetta il riavvio e controlla di nuovo i dati. Anche l’annullamento restituisce un segnalibro `undo` per lo stato che ha sostituito.

### Aggiornare un’installazione su Cloudflare {#update-a-cloudflare-deployment}

Se hai fatto il deploy con il pulsante, unisci la nuova versione di Pairlist da `https://github.com/matthacksteiner/pairlist` nella copia del tuo account GitHub e fai il push. Workers Builds distribuisce quindi la nuova versione. Non cambiare il nome del Worker in `wrangler.jsonc`, così l’installazione continua a usare il database esistente.

Se hai fatto il deploy da un clone, esegui `git pull`, `pnpm install --frozen-lockfile` e `pnpm exec wrangler deploy` da quel checkout. Mantieni lo stesso nome del Worker e lo stesso account, così l’installazione continua a usare il database esistente. Wrangler conserva il secret `ADMIN_TOKEN` già distribuito.

## Verifica locale e aggiornamenti del runtime {#local-verification-and-runtime-upgrades}

Esegui `bash ops/smoke.sh` su un computer di sviluppo con Docker. Usa nomi di progetto univoci, una rete interna, dati di prova e volumi separati. Non avvia mai il proxy. La CI controlla inoltre la sintassi shell degli script in ops ed esegue `nginx -t` su `ops/nginx.conf.example`. Il test aspetta un backup automatico, aggiunge un dato di controllo, esegue backup manuali e di aggiornamento, verifica che ne vengano conservati due, rimuove il dato di controllo dal database di origine, ripristina in un altro progetto, verifica che la sovrascrittura venga rifiutata, aspetta che l’app sia nello stato healthy e rilegge il dato di controllo recuperato. La pulizia finale rimuove entrambi i progetti temporanei e i loro volumi.

Docker e il job principale della CI fissano Node 24.24.0. Poiché node:sqlite può cambiare, la CI esegue i test dell’applicazione e la prova di ripristino isolata anche con l’ultima patch di Node 24, in un checkout usa e getta. Prima di cambiare la versione fissata, aggiorna insieme il Dockerfile e il workflow, riesegui entrambi i job e prova le migrazioni su un campione ripulito della versione precedente. Il test di ripristino con dati di prova non basta da solo a garantire la compatibilità con tutti i database del passato.
