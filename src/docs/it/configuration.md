<!-- 27b34fad3861 -->

# Configurazione e deploy

Questa pagina elenca tutte le impostazioni e i modi supportati per installare Pairlist su un server. Il [README](../README.md#quick-start) spiega come iniziare rapidamente. [operations.md](operations.md) contiene le procedure passo per passo per script, nginx, backup e ripristino.

## Impostazioni del server {#server-settings}

Il server Node legge le impostazioni dalle variabili d’ambiente. Un valore non valido blocca l’avvio con un messaggio di una riga che inizia con `pairlist:`.

| Variabile | Valore predefinito | Significato |
| --- | --- | --- |
| `PORT` | `3847` | Porta di ascolto, da 0 a 65535. |
| `HOST` | `127.0.0.1` | Indirizzo di ascolto. L’immagine Docker imposta `0.0.0.0`. |
| `DATA` | `data` | Cartella del database SQLite (`pair.db`). L’immagine usa `/data`. |
| `INSECURE` | `0` | `1` invia i cookie senza il flag `Secure`, così l’accesso funziona su HTTP in chiaro. Vale solo se `HOST` è `127.0.0.1`, altrimenti viene ignorato con un avviso. Solo per lo sviluppo. |
| `TRUST_PROXY` | `0` | `1` ricava l’indirizzo del client dall’ultima voce di `X-Forwarded-For`. Solo per un server raggiungibile esclusivamente attraverso un unico proxy fidato. Compose lo imposta per il container dell’app. |
| `CONTACT` | `mailto:admin@example.org` | Contatto per il subject delle notifiche web push (VAPID): un URL `https:` o un indirizzo `mailto:`. Compose lo imposta a `https://` seguito dal tuo `DOMAIN`. |
| `UPDATE_URL` | le note di versione su `main` nel repository di Pairlist su GitHub | Dove il server cerca note di versione più recenti, per segnalare una nuova versione al primo account. Controlla al massimo una volta al giorno e solo mentre quell’account usa il browser. Impostalo a un valore vuoto per disattivarlo. |

Nessuna è obbligatoria.

## Impostazioni di Docker Compose (`.env`) {#docker-compose-settings-env}

| Variabile | Valore predefinito | Obbligatoria | Significato |
| --- | --- | --- | --- |
| `DOMAIN` | nessuno | sì | Nome host pubblico. Caddy richiede il certificato per questo nome. |
| `BACKUP_KEEP` | `14` | no | Numero di snapshot di backup da conservare (intero positivo). |
| `BACKUP_HOURS` | `24` | no | Ore tra uno snapshot e l’altro, da 1 a 168. |
| `UPDATE_URL` | vedi sopra | no | `UPDATE_URL=` senza valore disattiva l’avviso di nuove versioni. |
| `APP_PORT` | `3847` | no | Solo con `PROXY=host`: porta di loopback su cui viene pubblicata l’app. |

[`.env.example`](../.env.example) è il modello. Un semplice `docker compose` legge il file `.env` accanto a `compose.yaml`. Gli script in `ops/` invece non lo fanno, di proposito: avviano Compose con `--env-file /dev/null`, prendono `DOMAIN` dagli argomenti e le impostazioni facoltative dall’ambiente del comando, per esempio `BACKUP_KEEP=30 bash ops/deploy.sh upgrade pairlist tasks.example.org`. Non inserire mai `.env` in un commit.

Neanche `PROXY=host` è un’impostazione di `.env`. È una variabile d’ambiente di `ops/deploy.sh` che esclude Caddy (vedi sotto).

## Opzioni di deploy {#deployment-options}

La pagina di accesso chiede ai motori di ricerca di non indicizzarla (`noindex`), così l’indirizzo del tuo server non compare nei risultati. Questo non protegge il server: a proteggerlo sono account e inviti.

### Caddy tramite Compose (predefinito) {#caddy-through-compose-default}

È l’[avvio rapido](../README.md#quick-start). Compose avvia tre servizi:

- `app`: il server Pairlist.
- `backup`: un ciclo di snapshot senza accesso alla rete.
- `proxy`: Caddy con HTTPS automatico.

Solo Caddy pubblica porte (80 e 443). I dati si trovano nel volume con nome `tasks`, gli snapshot in `backups`. Tra un’esecuzione e l’altra non cambiare il nome della cartella del progetto, perché Compose ne ricava i nomi dei volumi. Tutti i container hanno il file system radice in sola lettura, nessuna capability di Linux (Caddy conserva quella che apre le porte 80 e 443) e `no-new-privileges`.

### Nginx già presente sull’host {#existing-nginx-on-the-host}

Se l’host usa già le porte 80 e 443, escludi Caddy e pubblica l’app solo su `127.0.0.1:3847`:

```sh
PROXY=host bash ops/deploy.sh init pairlist tasks.example.org
```

Usa lo stesso `PROXY=host` per ogni `upgrade` successivo, altrimenti lo script avvia Caddy, che va in conflitto con nginx. [`ops/nginx.conf.example`](../ops/nginx.conf.example) è un vhost completo e commentato per questa configurazione: reindirizzamento da HTTP a HTTPS, TLS, limite di 8 MB per ogni richiesta di caricamento degli allegati, timeout del proxy di 60 s e `X-Forwarded-For` sovrascritto con l’indirizzo del client. [operations.md](operations.md#nginx-on-the-host) descrive l’installazione passo per passo, certificato compreso. Senza gli script, usa `docker compose -f compose.yaml -f ops/host-proxy.yaml up -d --build app backup`.

### Un solo proxy fidato {#one-trusted-proxy-only}

L’app è pensata per avere davanti esattamente un reverse proxy (Caddy o nginx). Con `TRUST_PROXY=1` usa l’ultima voce di `X-Forwarded-For` come indirizzo del client per il limite sui tentativi di accesso. Con un secondo proxy o una CDN davanti, l’app vede l’indirizzo di quel proxy e tutti condividono un unico limite. Se `TRUST_PROXY=1` è impostato, non esporre mai la porta dell’app direttamente su internet.

### Deploy automatici {#automatic-deploys}

Il workflow in `.github/workflows/check.yml` può distribuire `main` via SSH dopo il superamento dei controlli. Non fa nulla se il secret del repository `DEPLOY_HOST` non è impostato, quindi i fork non ne sono toccati. Vedi [operations.md](operations.md#automatic-deploys-from-github).

### Senza Docker {#without-docker}

L’uso in produzione senza Docker non è una configurazione supportata, e questo repository non contiene unit di systemd o simili. Se vuoi farlo comunque, ti servono:

- Node 24 e `pnpm install --prod --frozen-lockfile`.
- Una cartella `DATA` scrivibile, di cui fai tu il backup. Il servizio di backup esiste solo in Compose.
- Davanti, un proxy che termina TLS. L’app parla HTTP in chiaro e, senza `INSECURE=1`, imposta cookie `Secure`, che il browser conserva solo su HTTPS.

Avvia con `node server/index.js` (o `pnpm start`) e imposta `TRUST_PROXY=1` solo come descritto sopra. Il server si arresta in modo pulito con `SIGTERM` e `SIGINT`, e `GET /` funziona come controllo di stato.

### Cloudflare Workers {#cloudflare-workers}

Fai il deploy con il pulsante **Deploy to Cloudflare** o da un clone; entrambi i modi sono descritti nell’[avvio rapido per Cloudflare](../README.md#on-cloudflare-workers). Il file `wrangler.jsonc` nella radice configura il Worker, i file statici e un Durable Object basato su SQLite per i tuoi dati. Il pulsante copia il repository nel tuo account GitHub e collega la copia a Workers Builds, così ogni push fa un nuovo deploy. Legge il secret richiesto da `.dev.vars.example` e la sua descrizione da `cloudflare.bindings` in `package.json`.

- **`ADMIN_TOKEN`** è un secret obbligatorio del Worker. Usa un valore casuale robusto. Finché non esiste nessun account, l’app lo chiede come password di configurazione per creare il primo. Protegge anche le [richieste dell’operatore](operations.md#first-invitation-and-password-recovery). Per il primo deploy, esportalo nella shell e passa `--secrets-file .dev.vars.example`, così Wrangler lo carica insieme al Worker. Per impostarlo o sostituirlo su un Worker già distribuito usa `pnpm exec wrangler secret put ADMIN_TOKEN` dal checkout. Vedi la [documentazione di Cloudflare sui secret](https://developers.cloudflare.com/workers/configuration/secrets/#secrets-on-deployed-workers).
- **`CONTACT`** è facoltativo e non compare nel modulo di configurazione. Per impostarlo, aggiungilo a `wrangler.jsonc` sotto `vars`. Come contatto per le notifiche web push usa un URL `https:` o un indirizzo `mailto:`. Se il valore manca, è vuoto o non è valido (un valore non valido viene registrato nei log come avviso), Pairlist usa l’origine HTTPS della prima richiesta dell’app, la salva nel database e la mantiene, anche dopo un riavvio.
- **`UPDATE_URL`** è una variabile in `wrangler.jsonc` sotto `vars`, con lo stesso significato che ha con Node. Il modulo di configurazione richiede un valore, quindi lasciala lì. Per disattivare l’avviso di nuove versioni, impostala a `""` in `wrangler.jsonc` e rifai il deploy.
- **Workers Free e Workers Paid** supportano entrambi l’archiviazione SQLite usata da Pairlist. Il piano Free ha un limite giornaliero di richieste e un budget di CPU più ridotto per il Worker. Il Durable Object ha limiti propri per richieste, durata attiva e spazio di archiviazione. I client aperti usano il long polling, che mantiene attivo l’oggetto. Il piano Paid alza i limiti e può addebitare l’uso oltre le quantità incluse. Vedi i [limiti di Workers](https://developers.cloudflare.com/workers/platform/limits/) e i [prezzi di Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing/).
- **Dominio personalizzato.** Inizia con l’indirizzo `workers.dev` stampato da Wrangler. Per collegare un nome host di una zona Cloudflare attiva, aggiungilo come Custom Domain in `wrangler.jsonc` sotto `routes`, per esempio `"routes": [{ "pattern": "tasks.example.org", "custom_domain": true }]`, e rifai il deploy. Cloudflare crea il record DNS e il certificato TLS. Vedi i [Custom Domains di Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
- **Input vocale.** Usa un fornitore di riconoscimento vocale che il Worker distribuito possa raggiungere via internet. Un fornitore raggiungibile solo nella tua rete locale funziona con Node in esecuzione in quella rete.

Per lo sviluppo locale, esporta un `ADMIN_TOKEN` di prova ed esegui `pnpm run cf:dev`. In alternativa puoi usare un file locale `.dev.vars` basato su [`.dev.vars.example`](../.dev.vars.example). Git ignora `.dev.vars`.

## Comandi del server {#server-commands}

Eseguili sul server Node. Con Docker, anteponi `docker compose exec -T app`. Su Cloudflare, usa l’[endpoint dell’operatore](operations.md#first-invitation-and-password-recovery).

| Comando | Che cosa fa |
| --- | --- |
| `node server/index.js invite` | Stampa un codice di registrazione monouso, valido 24 ore. |
| `node server/index.js recover USERNAME` | Stampa un codice di recupero della password per quell’account, valido 15 minuti. |

## Input vocale {#voice-input}

L’input vocale invia una registrazione a un servizio vocale e riceve in risposta le attività. Pairlist funziona con qualsiasi servizio che offra un’API compatibile con OpenAI. Il modulo si apre con i campi già compilati con OpenRouter e i modelli consigliati; la funzione resta nascosta finché il modulo non viene salvato almeno una volta.

Accedi con il primo account e apri **Input vocale** nel menu dell’account (nell’app Android sotto il tuo nome utente). Le impostazioni valgono per tutti gli account del server.

| Campo | Significato |
| --- | --- |
| **URL di base** | L’indirizzo dell’API fino alla versione compresa, per esempio `https://openrouter.ai/api/v1` o `https://api.openai.com/v1`. Pairlist aggiunge `/audio/transcriptions` e `/chat/completions`. Con Node, `http:` è ammesso per un servizio nella tua rete. Su Cloudflare, usa un fornitore raggiungibile da internet. |
| **Chiave API** | Viene inviata come `Authorization: Bearer`. Una volta salvata la chiave, al posto del campo compare una riga con **Salvata**, con **Sostituisci** per inserire una nuova chiave e **Rimuovi** per eliminarla al salvataggio. Un nuovo indirizzo su un altro host elimina la chiave salvata, a meno che tu non la inserisca di nuovo; la riga lo segnala prima del salvataggio. Funziona anche un servizio locale senza chiave. |
| **Modelli** | Con un indirizzo di OpenRouter, scegli una delle combinazioni qui sotto o **Modelli propri**. I due campi dei modelli compaiono solo con **Modelli propri**, e sempre con qualsiasi altro indirizzo, perché i suggerimenti sono ID di modelli di OpenRouter. Se scegli prima un suggerimento, i campi si compilano automaticamente, così puoi partire da lì per i tuoi modelli. |
| **Modello di trascrizione (facoltativo)** | Un modello di riconoscimento vocale come `mistralai/voxtral-mini-transcribe-3-0` su OpenRouter o `whisper-1` su OpenAI. Pairlist ottiene prima la trascrizione e poi invia il testo al modello per le attività. |
| **Modello per le attività** | Un modello di chat che trasforma la trascrizione in attività. Senza modello di trascrizione riceve direttamente la registrazione, come audio WebM, Ogg, MP4 o M4A, quindi deve capire l’audio in questi formati, come `xiaomi/mimo-v2.6-flash` su OpenRouter. I modelli di chat di OpenAI accettano solo WAV e MP3: con OpenAI, imposta un modello di trascrizione. |

I suggerimenti per OpenRouter, provati nel dicembre 2026 con una registrazione in tedesco:

| Suggerimento | Modello di trascrizione | Modello per le attività | Note |
| --- | --- | --- | --- |
| Consigliato | `mistralai/voxtral-mini-transcribe-3-0` | `anthropic/claude-haiku-5.5` | Il più preciso; elimina gli intercalari. Circa 5 secondi e un decimo di centesimo per registrazione. |
| Più economico | `nvidia/nemotron-3.5-transcribe` | `xiaomi/mimo-v2.6-flash` | Costa circa un terzo; ogni tanto ipotizza un progetto che non è stato nominato. |
| Un solo passaggio | (vuoto) | `xiaomi/mimo-v2.6-flash` | Il modello per le attività elabora direttamente l’audio. È più lento e gli intercalari possono finire nei titoli. |

I nomi dei modelli cambiano spesso. Prendili dall’elenco dei modelli del tuo fornitore; su OpenRouter puoi filtrarlo per modalità di input (audio) e di output (trascrizione).

Come funziona: il browser o l’app registra (WebM, Ogg o MP4 nel browser, MP4/AAC su Android) e invia la registrazione al tuo server, che la inoltra al servizio. Le due chiamate insieme possono durare fino a 55 secondi, meno dei timeout di 60 secondi dell’esempio per nginx. Una registrazione può arrivare a 5 MiB, un limite ben superiore allo spazio necessario per i 5 minuti di registrazione del client. Ogni account può avviare 6 riconoscimenti al minuto. I costi dipendono dal tuo fornitore.

Che cosa esce dal tuo server: la registrazione o la sua trascrizione, la data e l’ora attuali e i nomi di progetti, sezioni, persone ed etichette dell’account, perché il servizio possa assegnarli. Scegli un fornitore di cui accetti le regole sui dati. Su OpenRouter puoi limitare il tuo account ai fornitori che non conservano i dati (Zero Data Retention). In questo caso, alcuni modelli restituiscono l’errore 424, perché nessuno dei loro fornitori soddisfa il requisito; nel dicembre 2026 è successo con i modelli Gemini di Google. I tre suggerimenti funzionano anche così.

## Risorse necessarie {#resource-needs}

Su un piccolo server Node, prevedi circa 1 GiB di RAM. A ogni accesso la password viene sottoposta a hashing con scrypt (circa 128 MiB per calcolo, al massimo due contemporaneamente). Il database cresce con gli allegati, che vi sono salvati (fino a 5 MiB ciascuno). Prevedi spazio su disco per il database, per ogni snapshot conservato e per una copia di lavoro temporanea.
