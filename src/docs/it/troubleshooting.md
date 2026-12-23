<!-- f4f9760ed638 -->

# Risoluzione dei problemi

I problemi che capitano a chi ospita Pairlist. Gli errori che si verificano solo dietro nginx sono trattati anche in [operations.md](operations.md#nginx-on-the-host).

**`docker compose up` si ferma con `required variable DOMAIN is missing a value`.** Imposta `DOMAIN` nel file `.env` accanto a `compose.yaml` (`cp .env.example .env`). Gli script in `ops/` non leggono `.env`; passa il nome host come ultimo argomento.

**La porta 80 o 443 è già in uso.** Sull’host c’è un altro server web. Usalo come proxy al posto di Caddy: vedi [Nginx già presente sull’host](configuration.md#existing-nginx-on-the-host) (`PROXY=host`).

**Il sito non si carica o il browser segnala un problema con il certificato.** Caddy ottiene un certificato solo se il record DNS di `DOMAIN` punta all’host e le porte 80 e 443 sono raggiungibili da internet. Controlla `docker compose logs proxy` e apri entrambe le porte nel firewall dell’host e del tuo provider.

**L’accesso non funziona via HTTP in chiaro su un indirizzo della rete locale.** I cookie hanno il flag `Secure`, e `INSECURE=1` viene ignorato se `HOST` non è `127.0.0.1`. Usa HTTPS, oppure raggiungi un server di sviluppo su `127.0.0.1` tramite un tunnel SSH (`ssh -L 3847:127.0.0.1:3847 your-server`) o, per un telefono collegato via USB, con `adb reverse tcp:3847 tcp:3847`.

**I caricamenti falliscono con 413 dietro nginx.** Per impostazione predefinita nginx limita il corpo delle richieste a 1 MB. Gli allegati vengono inviati in base64, quindi 5 MiB diventano circa 7 MB. Imposta `client_max_body_size 8m;` come in `ops/nginx.conf.example`.

**Gli aggiornamenti in tempo reale si bloccano o il proxy restituisce 504 dopo un minuto.** Un timeout del proxy è più breve del long poll di 25 secondi. Mantieni `proxy_read_timeout` ad almeno 60 s.

**I promemoria non arrivano.** Controlla che sul dispositivo i promemoria siano attivati (**Attiva i promemoria** nel menu dell’account) e che le notifiche siano consentite. Le notifiche web push richiedono HTTPS e un browser tra quelli supportati. Su Android, consenti sveglie e promemoria ed escludi l’app dal risparmio energetico aggressivo. La consegna non è garantita, e i promemoria persi durante un’interruzione non vengono inviati in seguito.

**L’accesso restituisce 429 con «Riprova tra un minuto».** Ogni minuto il server consente 30 tentativi per indirizzo del client e 3 tentativi falliti per account e indirizzo. Inoltre esegue al massimo due calcoli dell’hash delle password contemporaneamente. Aspetta un minuto. Se succede a più persone insieme, l’app vede l’indirizzo del proxy per ogni richiesta: controlla che il proxy imposti `X-Forwarded-For` e che sia impostato `TRUST_PROXY=1`.

**Qualcuno ha dimenticato la password.** Esegui `docker compose exec -T app node server/index.js recover USERNAME` e passagli il codice in privato. Vale 15 minuti e si inserisce in **Password dimenticata?**.

**Il server si ferma con `pairlist: PORT must be…`, `INSECURE must be 0 or 1…` o `cannot open the database in DATA=…`.** Il messaggio indica la variabile. `PORT` deve essere un numero intero non superiore a 65535, `INSECURE` e `TRUST_PROXY` devono essere `0` o `1`, `UPDATE_URL` deve essere un indirizzo web o vuoto, e `DATA` deve essere una cartella che il server può creare e in cui può scrivere.

**Il server non si avvia o `pnpm install` dà un avviso sull’engine.** Pairlist richiede Node 24 per `node:sqlite`. Controlla con `node -v`.

**Quando sposti un’attività, compare il messaggio «Prima sposta o elimina le sottoattività».** Il server è più vecchio dell’app e non può spostare un’attività insieme alle sue sottoattività. [Aggiorna il server](../README.md#updating).

**Il browser non segnala una nuova versione del server.** Solo il primo account vede **Aggiorna il tuo server** nella barra laterale, e solo per le versioni con qualcosa di nuovo. Sui telefoni compare solo nel menu dell’account. Il server controlla al massimo una volta al giorno e ha bisogno di accedere in uscita a `raw.githubusercontent.com`. Controlla che `UPDATE_URL` non sia impostato a un valore vuoto. Una versione precedente a questa funzione richiede un aggiornamento senza avviso.

**L’app Android dice che una nuova versione richiede un server più recente.** La nuova versione usa qualcosa che il tuo server non ha ancora. [Aggiorna il server](../README.md#updating), riapri l’app e tocca **Aggiorna**.

**L’app Android non trova una nuova versione.** Solo le versioni scaricate dalla pagina delle versioni verificano la disponibilità di aggiornamenti, al massimo una volta al giorno. Se la nuova versione contiene solo piccole correzioni, non compare alcuna riga sopra l’elenco, ma nelle impostazioni compare **Aggiornamento disponibile**. Controlla che **Cerca aggiornamenti** sia attivo. Una versione precedente a questa funzione richiede un aggiornamento manuale.

**Android non installa l’aggiornamento.** Nelle impostazioni di Android consenti **Installa app sconosciute** per Pairlist e libera un po’ di spazio. Se non funziona ancora, scarica l’APK dalla [pagina delle versioni](https://github.com/matthacksteiner/pairlist/releases) e aprilo. Non disinstallare prima l’app: così elimineresti i dati salvati solo sul telefono e le modifiche non inviate.

## Cloudflare Workers {#cloudflare-workers}

**L’accesso fallisce con l’errore 1102.** Controlla nelle metriche del Worker se Cloudflare ha interrotto la richiesta per consumo di CPU o di memoria. Per l’accesso si usa scrypt per l’hashing delle password. Se le richieste superano il limite di CPU di Workers Free, passa a Workers Paid per avere un budget di CPU più alto per il Worker. Vedi il [riferimento di Cloudflare sugli errori](https://developers.cloudflare.com/workers/observability/errors/) e i [limiti di Workers](https://developers.cloudflare.com/workers/platform/limits/).

**Un nuovo indirizzo `workers.dev` dà un errore TLS.** Al primo deploy il rilascio del certificato può richiedere alcuni minuti. Aspetta e riprova l’URL HTTPS stampato da Wrangler. Se l’errore persiste, controlla che la route `workers.dev` sia abilitata per il tuo Worker. Vedi le [impostazioni `workers.dev` di Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).
