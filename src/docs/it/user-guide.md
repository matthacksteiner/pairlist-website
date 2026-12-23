<!-- 0e4f8bde3db3 -->

# Guida all’uso

Come usare Pairlist nel browser e su Android. Per gestire il server, leggi il [README](../README.md).

## Funzioni {#features}

**Attività e progetti**

- Su Android il riquadro di una nuova attività si apre in formato piccolo. Trascinalo verso l’alto per ingrandirlo, con spazio per un titolo lungo, la descrizione e le sottoattività. Trascinalo verso il basso per rimpicciolirlo o chiuderlo.
- Dopo che hai aggiunto un’attività, l’elenco scorre fino a mostrarla, se non è già sullo schermo.
- Attività ricorrenti che restano legate al giorno di partenza anche con il cambio dell’ora, e inserimento rapido in inglese e nella lingua dell’interfaccia (tedesco, francese, spagnolo, italiano o olandese).
- Input vocale: dopo aver configurato un servizio vocale, detti più attività in una volta, le controlli e le aggiungi tutte.
- Sottoattività su qualsiasi numero di livelli, completate, ripetute ed eliminate insieme all’attività principale.
- Sottoprogetti fino a quattro livelli: puoi comprimerli, cercarli e gestirli nella pagina **Progetti** e trascinarli in un altro punto o in un altro progetto.
- Commenti e allegati per ogni attività (file fino a 5 MiB ciascuno, salvati in SQLite). In un progetto condiviso li vedono anche gli altri membri.
- Incolla immagini dagli appunti nelle attività nuove ed esistenti.
- Importazione da Todoist (backup ZIP o CSV dei progetti).

**Viste e interfaccia**

- Tocca il cerchio di un’attività per completarla. Il cerchio si riempie, il titolo viene barrato e l’attività scompare dall’elenco. In basso compare il messaggio **Completate**, e con **Annulla** recuperi l’attività. Nel browser il messaggio resta finché il puntatore o il focus della tastiera sono su di esso. Per le attività ricorrenti il messaggio indica invece la data successiva, e nel browser offre comunque **Annulla**.
- Calendario, filtri, progetti preferiti, riordino per trascinamento e una cronologia delle operazioni, raggruppata per giorno, con filtri per progetto, persona, tipo e data.
- Il menu del progetto si apre dai tre puntini in alto quando il progetto è aperto: modifica, aggiungi ai preferiti, aggiungi una sezione, condividi, copia il link, mostra le attività completate o la cronologia, elimina. Anche Posta in arrivo e Oggi hanno un menu per le attività completate e la cronologia. In Oggi entrambe le voci riguardano solo la giornata corrente. Nel browser, nella barra laterale, puoi aprire lo stesso menu dai tre puntini accanto a ogni progetto o con un clic destro sul progetto. Da lì puoi anche aggiungere un progetto sopra o sotto.
- Un menu su ogni attività con data, priorità, promemoria, spostamento, duplicazione, copia ed eliminazione: aprilo con il clic destro, con i tre puntini o premendo `.`. Se hai selezionato più attività, le modifiche si applicano a tutte. Su Android un tocco apre l’attività in un riquadro dal basso, con il menu dietro i tre puntini. Tocca il titolo o la descrizione nel riquadro per modificarli direttamente nel riquadro; vengono salvati quando lasci il campo o chiudi il riquadro. Se sposti un’attività in un altro progetto, le sottoattività la seguono. Una sottoattività assegnata a una persona che non fa parte del nuovo progetto resta senza assegnatario. Lo spostamento non chiede conferma; il messaggio che segue offre **Annulla**. Per modificare più attività insieme su Android, scegli **Seleziona attività** nel menu in cima a un elenco, tocca le attività e scegli in basso **Completa**, **Data**, **Sposta** o **Elimina**. Le prime tre offrono **Annulla**; le attività ricorrenti già passate alla data successiva restano a quella data.
- Nel browser ogni vista e ogni progetto ha il suo indirizzo: Indietro e Avanti permettono di passare dall’una all’altro, ricaricando la pagina resti dove sei e puoi salvare una vista nei segnalibri. Se è aperta un’attività o un’altra finestra di dialogo, Indietro chiude prima quella.
- Scorciatoie da tastiera nel browser: premi `?` per l’elenco completo, oppure aprilo dal menu dell’account. Agiscono sull’attività che ha il focus, altrimenti su quella sotto il mouse. `Z` annulla gli ultimi passaggi, tranne le eliminazioni.
- Interfaccia in inglese, tedesco, francese, spagnolo, italiano e olandese, da scegliere nel menu dell’account.
- Sette temi con colori e carattere propri (Lemon, Lime, Neon, Amethyst, Brass, Lagoon, Coral), ciascuno chiaro e scuro. Ne scegli uno nel menu dell’account e si sincronizza sugli altri dispositivi del tuo account. La scelta tra chiaro e scuro vale invece per il singolo dispositivo. Nell’app Android anche l’icona prende i colori del tema. Cambia quando esci dall’app, che in quel momento sparisce dall’elenco delle app recenti; in alcune schermate Home l’icona viene anche tolta e va riposizionata.

**Promemoria e sincronizzazione**

- Modalità offline nel browser con risincronizzazione automatica e rilevamento dei conflitti (vedi [offline.md](offline.md)).
- Notifiche web push per i browser.
- Notifiche push immediate su Android tramite il servizio in primo piano **In tempo reale**, allarmi nativi e due widget per la schermata Home (un elenco di attività e un pulsante per aggiungerne).
- Promemoria per luogo: quando arrivi in un posto o quando te ne vai. Li imposta e li invia l’app Android; nel browser puoi riusare i luoghi che hai già.

## Account e inviti {#accounts-and-invitations}

Per registrarsi serve un codice di invito monouso, valido 24 ore. L’unica eccezione è il primo account su Cloudflare: finché non esiste nessun account, l’app mostra **Configura Pairlist** e chiede la password di configurazione, cioè l’`ADMIN_TOKEN` scelto durante il deploy. Crea un codice sul server con `node server/index.js invite` (con Docker: `docker compose exec -T app node server/index.js invite`). Il primo account può creare codici anche nell’app, con **Invita il partner** nel menu dell’account; gli altri account non possono. L’app mostra il codice intero con **Copia codice**, e **Condividi** lo invia a un’altra app se il dispositivo lo permette. Le password hanno da 10 a 200 caratteri.

Un account creato nel browser parte con alcune attività nella posta in arrivo che spiegano le basi: completare un’attività, scriverne una intera in una riga e, dove possibile, dettare le attività, invitare qualcuno e attivare i promemoria. Quando non ti servono più, completale o eliminale: non tornano.

Non esiste il ripristino della password via e-mail. Chi la dimentica sceglie **Password dimenticata?** nella schermata di accesso e inserisce un codice di recupero con una nuova password. Ci sono due modi per ottenere il codice:

- Un utente che ha effettuato l’accesso lo crea con **Codice di recupero** nel menu dell’account. Serve la password, il codice vale un anno e uno nuovo sostituisce il precedente. **Copia codice** lo mette negli appunti; conservalo in un gestore di password.
- Chi gestisce il server ne crea uno sul server con `node server/index.js recover USERNAME`. Vale 15 minuti.

Il ripristino disconnette l’account ovunque.

## Condivisione e progetti {#sharing-and-projects}

Ogni progetto ha un proprietario e un numero qualsiasi di membri. Crea un progetto con **Nuovo** accanto a Progetti. Aprilo, scegli **Condividi** e inserisci i nomi utente esatti delle persone con cui condividerlo, separati da virgole. Ogni persona indicata deve avere un account sul tuo server (vedi sopra). Sotto il campo Pairlist propone le persone dei tuoi altri progetti che corrispondono a quello che scrivi; tocca un nome per aggiungerlo.

- Ogni membro può aggiungere, modificare, completare, spostare ed eliminare attività, commentare, allegare file e aggiungere sezioni.
- Solo il proprietario può rinominare il progetto, eliminarlo e cambiarne i membri. In **Gestisci** revochi l’accesso rimuovendo un nome. Chi viene rimosso perde subito l’accesso. Se ha un’attività aperta, questa si chiude alla sincronizzazione successiva, e le attività che gli erano assegnate restano senza assegnatario.
- Puoi assegnare un’attività al proprietario o a un membro. **Entrambi** (se siete in due) o **Tutti** (se siete di più) significa nessuno in particolare.
- **Notifiche** (la campanella) elenca le attività che qualcun altro ti ha assegnato e quelle che hai creato o che ti sono state assegnate e che qualcun altro ha completato. Ognuna arriva anche come notifica sui dispositivi con i promemoria attivati. Se l’attività viene riaperta, l’avviso di completamento sparisce; **Segna come letta** svuota l’elenco. Contano come completate anche le sottoattività completate insieme all’attività principale.
- La posta in arrivo è privata. Se sposti un’attività nella tua posta in arrivo, questa sparisce con le sue sottoattività dall’elenco condiviso.
- La cronologia appartiene al progetto, quindi anche i nuovi membri vedono le voci degli ultimi 180 giorni, anche quelle precedenti al loro ingresso nel progetto. Sono compresi i titoli delle attività che hai eliminato o spostato fuori dal progetto.

Un’app Android precedente all’introduzione dei membri mostra solo il primo membro e può modificare l’elenco dei membri solo nei progetti che ne hanno al massimo uno; aggiornala per gestirne di più.

Per creare un sottoprogetto, scegli un **Progetto principale** nella finestra del progetto. Nel browser, trascina un progetto nella barra laterale o nella pagina **Progetti** (clicca sul titolo sopra l’elenco). Nell’app Android, apri **Elenchi → Gestisci progetti** e trascina la maniglia. Trascina il progetto lateralmente per cambiarne il livello. Ogni persona organizza i progetti per sé, quindi un progetto condiviso può stare in un punto diverso per ciascun membro. Se elimini un progetto, i suoi sottoprogetti salgono di un livello.

## Inserimento rapido {#quick-input}

Scrivi una data, un progetto o una priorità nel titolo dell’attività e Pairlist li imposta per te. Pairlist riconosce sempre l’inglese, più la lingua dell’interfaccia: il tedesco se l’interfaccia è in tedesco o in inglese, altrimenti il francese, lo spagnolo, l’italiano o l’olandese. **Usa il titolo così com’è** lascia il testo invariato.

- `domani alle 8 Preparare il tè p1 #Casa /Cucina @presto`
- `ogni lunedì alle 9 Rivedere gli appunti p3 @lavoro`
- `ogni ultimo venerdì del mese Fare i conti` si ripete l’ultimo venerdì di ogni mese.
- `ogni 3 giorni Annaffiare le piante` mantiene la cadenza prevista.
- `ogni! 3 giorni Annaffiare le piante` conta dal giorno in cui completi l’attività.
- `nei giorni feriali alle 7:30 Preparare lo zaino` vale dal lunedì al venerdì, senza tenere conto delle festività.
- `tra 3 mesi Dentista`, `tra due settimane`, `fine mese`, `il prossimo fine settimana` e `dopodomani sera` contano a partire da oggi.
- `every 3rd Monday and last workday until 31 Dec Report` si ripete nei giorni indicati. La data finale è compresa.
- Funzionano anche `ogni 2 ore Bere acqua`, `ogni lun, mer alle 17 Palestra` e `ogni 15 e ultimo del mese Affitto`.
- `senza data` o `no date` rimuove la data.
- Con l’interfaccia in francese `demain 9h Appeler Marie` o `tous les lundis Réunion`, in spagnolo `pasado mañana por la tarde Dentista` o `cada 2 semanas Riego`, in italiano `domani alle 15 Chiamare Luca` o `ogni venerdì Spesa`, in olandese `morgenochtend Bakker` o `om de week Planten`.

Le parti riconosciute vengono evidenziate mentre scrivi. Dopo `#`, `/` e `@` compare un elenco di progetti, sezioni o etichette. Tocca una voce oppure sceglila con le frecce e Invio. `#Inbox` (o il nome della posta in arrivo nella lingua dell’interfaccia) mette l’attività nella posta in arrivo.

Il riconoscimento si basa su regole. Funzionano anche date come 31.12.2027 e 2027-12-31. Capisce le espressioni di data più comuni in queste lingue, ma non le durate come `per 45 min` né i promemoria relativi come `!30 min prima`. Un’indicazione breve come `il 3` o `24.12` vale come data solo alla fine del titolo, oppure dopo una parola come l’inglese `on`. Un orario riconosciuto imposta un promemoria. Con `#` scegli un progetto esistente e con `/` una sezione esistente di quel progetto. Le nuove sezioni si aggiungono dal campo **Sezione**. Le parti sconosciute come `#123` o `/latte` restano nel titolo. La ricerca trova le `@etichette`. `p1` è la priorità più alta, `p4` la più bassa.

Un’attività aperta e gli elenchi mostrano i campi con gli stessi segni che scrivi: `#Casa`, `/Cucina`, `p1`, `@presto`, `!08:00` per un promemoria e `+Anna` per la persona a cui è assegnata. Nell’attività aperta, fai clic o tocca un campo per modificarlo. Nel browser puoi modificare progetto, sezione ed etichette direttamente nell’attività. Anche il bordo del cerchio dell’attività mostra la priorità: ne prende il colore ed è più spesso per `p2` e `p1`. Dove scegli la priorità, tre barre ne indicano il livello: tutte piene per `p1`, nessuna per `p4`.

## Input vocale {#voice-input}

Parla liberamente, per esempio «domani alle 9 chiamare il dentista, venerdì pagare l’affitto, è urgente, e comprare il latte per casa», e Pairlist ne ricava attività separate con data, priorità e progetto.

- Quando aggiungi un’attività, tocca il microfono accanto al pulsante di salvataggio, oppure sul telefono tieni premuto il pulsante più. Nel browser funziona anche `Shift+Q`; nell’app Android, tieni premuta l’icona dell’app e scegli **Detta le attività**. Quando ti viene chiesto, consenti l’uso del microfono.
- Parla, poi scegli **Fatto** o premi `Enter`. `Escape` scarta la registrazione. Una registrazione si ferma da sola dopo 5 minuti. Nell’app Android la registrazione occupa tutto lo schermo e mostra un esempio di quello che puoi dire; il pulsante con la freccia corrisponde a **Fatto**, la croce scarta la registrazione. Se l’hai avviata tenendo premuto il pulsante più, puoi continuare a tenerlo premuto mentre parli: quando lo rilasci la registrazione viene inviata, se fai scorrere il dito fuori dal pulsante viene scartata. Se lo rilasci entro un secondo dall’inizio, la registrazione resta aperta e la concludi con i pulsanti.
- **Controlla le attività** mostra una riga per attività, scritta come nell’[inserimento rapido](#quick-input), con le parti riconosciute evidenziate. Modifica una riga scrivendo, rimuovila con la croce e guarda in **Trascrizione** che cosa è stato capito. **Aggiungi 3 attività** le aggiunge tutte. Prima di allora non viene salvato nulla. Se Pairlist non riconosce alcuna attività, per esempio perché hai detto solo una data, la schermata lo segnala e mostra la trascrizione; riprova dicendo che cosa c’è da fare.
- Le attività finiscono nel progetto aperto, a meno che tu non ne nomini un altro. I nomi di progetti, sezioni, persone ed etichette contano solo se esistono già. Nei progetti condivisi puoi assegnare le attività alle persone.

Nella modalità locale su Android, apri **Elenchi → Impostazioni → Input vocale**. Inserisci l’indirizzo HTTPS di un servizio vocale compatibile con OpenAI, la tua chiave API e un modello per le attività. Se il modello per le attività richiede del testo in ingresso, aggiungi un modello di trascrizione. Il microfono compare quando indirizzo, chiave e modello per le attività sono salvati. Pairlist invia le registrazioni direttamente a quel servizio tramite la rete. La chiave è salvata sul dispositivo. Dopo aver ripristinato o importato i dati locali, inseriscila di nuovo.

Se usi un server Pairlist, è il primo account a configurare il servizio vocale, in **Input vocale** nel menu dell’account. Il tuo server Pairlist inoltra le registrazioni al servizio. Gli altri account vedono **Input vocale** nelle impostazioni come una riga di stato: indica se il server è configurato, ma non possono modificarlo. Vedi la [configurazione del server](configuration.md#voice-input).

## Attività ricorrenti e sottoattività {#recurring-tasks-and-subtasks}

Quando completi un’attività ricorrente, la data dell’occorrenza completata resta nella cronologia e viene calcolata la prima data successiva a oggi. Le scadenze già trascorse vengono saltate. Una ripetizione finisce quando scegli **Nessuna**, oppure dopo la data di fine che imposti in **Termina**.

Su Android puoi scrivere le sottoattività insieme a una nuova attività: trascina verso l’alto il riquadro della nuova attività, o tocca la sua maniglia, e scegli **Aggiungi sottoattività**. Ogni riga riconosce date, priorità ed etichette come un titolo.

**Aggiungi sottoattività** in un’attività aperta permette di suddividerla su qualsiasi numero di livelli; le scrivi una dopo l’altra e le spunti direttamente lì. Le sottoattività ereditano progetto e sezione. Per trasformare un’attività esistente in sottoattività, aumenta il suo rientro nell’elenco o scegli la sua **Attività principale** nell’attività aperta. Gli elenchi mostrano quante sottoattività sono completate e permettono di comprimerle. Completando un’attività completi anche le sue sottoattività aperte, e **Annulla** nel messaggio riapre esattamente quelle. Quando un’attività ricorrente passa alla data successiva, le sue sottoattività tornano aperte e le loro date si spostano dello stesso numero di giorni. Le sottoattività con una propria ripetizione mantengono la loro cadenza. Eliminando un’attività elimini anche le sue sottoattività.

## Promemoria nel browser {#reminders-in-the-browser}

La scadenza determina cosa compare in Oggi e In programma. Imposta a parte **Promemoria il** per una notifica singola. In un progetto condiviso, i promemoria delle attività non assegnate arrivano a tutti. Quelli delle attività assegnate arrivano alla persona incaricata. Anche le assegnazioni e i completamenti fatti da altri arrivano come notifiche (vedi [Condivisione e progetti](#sharing-and-projects)). Gli orari dei promemoria seguono il fuso orario del dispositivo. Le scadenze sono date di calendario.

Su ogni dispositivo apri il tuo account, scegli **Attiva i promemoria** e consenti le notifiche.

- Le notifiche web push richiedono HTTPS (o localhost) e un browser supportato con il relativo permesso. Pairlist accetta solo i servizi push di Chrome, Firefox, Safari ed Edge.
- Il server controlla i promemoria in scadenza ogni dieci secondi e prova a consegnarli una sola volta. La consegna dipende dal servizio push del browser, quindi non è garantita. I promemoria persi durante un’interruzione non vengono inviati in seguito.
- Pairlist controlla la sottoscrizione attiva alle notifiche push quando accedi, apri l’app, torni sulla pagina e dopo una perdita di connessione. Se manca il permesso, l’app mostra un avviso; consenti le notifiche nelle impostazioni del browser e tocca l’avviso. Quando esci dall’account, l’attivazione locale viene rimossa.

## Nuove versioni nel browser {#new-versions-in-the-browser}

Pairlist ti avvisa quando è cambiato qualcosa. **✕** nasconde l’avviso.

- **Nuova versione di Pairlist: ricarica** compare sopra l’elenco in una scheda aperta dopo l’aggiornamento del server. Toccalo per caricare la nuova versione. Le modifiche non ancora inviate restano.
- **Novità in Pairlist** compare sopra l’elenco una volta in ogni browser dopo un aggiornamento. Toccalo per leggere le novità. **Novità** nel menu dell’account le mostra di nuovo tutte.
- **Aggiorna il tuo server** compare in fondo alla barra laterale quando c’è una versione più recente per il server, solo al primo account, cioè a chi lo gestisce. Cliccalo per leggere le novità e copiare i comandi per l’aggiornamento. Non viene aggiornato nulla finché non li esegui. Se lo nascondi, non ricompare finché una versione successiva non ha qualcosa di nuovo. La voce nel menu dell’account resta. I telefoni non hanno la barra laterale e mostrano solo quella voce.

Una versione con sole piccole correzioni non mostra alcun avviso.

## App Android {#android-app}

L’app nativa richiede Android 8 o successivo. Al primo avvio una breve introduzione mostra le funzioni principali: come scrivere un’intera attività in una riga, dettare le attività, condividerle e usare i promemoria. Scorrila o tocca **Salta**. Poi l’app chiede come vuoi usare Pairlist: **Solo su questo telefono** o **Con il mio server**. Se scegli il server, inserisci il suo indirizzo; **Salta, usa solo su questo telefono** permette di iniziare senza, e **Come configurarne uno** mostra le diverse modalità per eseguire un server. Con un server, poi accedi o crei il tuo account. Per rivedere l’introduzione, apri **Elenchi**, tocca **Impostazioni** (con un server, il tuo nome utente) e scegli **Mostra introduzione**. Scarica l’app dalla [pagina delle versioni](https://github.com/matthacksteiner/pairlist/releases) oppure compilala da te come descritto in [android.md](android.md).

Condividi un link o un testo da un’altra app e scegli **Pairlist**: il riquadro della nuova attività si apre sopra quell’app con il testo già inserito. Il titolo di una pagina diventa il nome dell’attività e il link la sua descrizione. **Usa il titolo così com’è** è già selezionato, così le parole del testo condiviso non impostano data, progetto o etichette; deselezionalo per farle riconoscere. L’attività finisce nella posta in arrivo, a meno che tu non scelga un altro progetto prima di salvare. Salvando o chiudendo il riquadro torni all’app da cui hai condiviso.

### Aggiornare l’app Android {#updating-the-android-app}

Quando una versione introduce novità per te, sopra l’elenco compare il messaggio **Nuova versione disponibile**. Tocca **Mostra** per leggere le novità e **Aggiorna** per installarla. Non viene installato nulla finché non tocchi **Aggiorna**. La prima volta Android ti chiede di consentire a Pairlist di installare app: tocca **Apri le impostazioni**, consenti e torna indietro. A seconda della versione di Android e del telefono, il sistema chiede conferma ancora una volta. Pairlist si chiude per l’aggiornamento; riaprila subito dopo. Le tue attività, le modifiche non inviate e le impostazioni restano.

- **✕** e **Più tardi** nascondono la riga finché una versione successiva non ha qualcosa di nuovo. **Aggiornamento disponibile** in **Elenchi → Impostazioni** (con un server, il tuo nome utente) resta, anche per le versioni con sole piccole correzioni.
- Se la nuova versione richiede un server più recente del tuo, l’app lo dice invece di offrire **Aggiorna**. Aggiorna prima il server.
- **Novità**, nello stesso punto, elenca le modifiche della versione che hai.
- L’app interroga GitHub al massimo una volta al giorno, quando la apri. Disattiva **Cerca aggiornamenti** se non lo vuoi, o se un’altra app come Obtainium tiene aggiornata Pairlist.

Questo funziona nelle versioni scaricate dalla [pagina delle versioni](https://github.com/matthacksteiner/pairlist/releases). Una versione compilata o firmata da te non cerca aggiornamenti. Le versioni precedenti a questa funzione richiedono ancora un aggiornamento manuale.

### Usare l’app senza server {#using-the-app-without-a-server}

**Solo su questo telefono** apre la tua posta in arrivo senza account. Attività, progetti, promemoria, commenti e allegati sono salvati sul telefono. Anche attività ricorrenti, calendari, filtri, cronologia, widget e importazione da Todoist funzionano in questa modalità. All’apertura del database locale vengono rimosse le voci della cronologia più vecchie di 180 giorni.

Condivisione, assegnazione delle attività, filtro **Assegnata a**, inviti, sincronizzazione tra dispositivi e notifiche in tempo reale richiedono un server. Per passare a un server, apri **Elenchi → Impostazioni → Connetti a un server**. Quando ti colleghi, le attività locali restano sul telefono. Per tornare a usarle, scegli **Solo su questo telefono** da **Cambia server**.

### Backup e ripristino dei dati locali {#backing-up-and-restoring-local-data}

Se il backup di Android è attivo sul telefono, Android può salvare il database locale di Pairlist nel tuo account Google e includerlo nel trasferimento a un altro dispositivo. Dopo il ripristino su un nuovo telefono, scegli **Solo su questo telefono** per aprire le attività ripristinate. Il backup automatico nel cloud ha un limite di 25 MiB. Se il database lo supera, Pairlist mostra un avviso nelle impostazioni.

Per salvare manualmente una copia, apri **Elenchi → Impostazioni → Esporta dati** e scegli dove Android deve salvare il file `pairlist-YYYY-MM-DD.pairlist`. Contiene i tuoi dati locali, allegati compresi. Conserva il file in un posto privato.

Per ripristinare un file, scegli **Solo su questo telefono**, poi apri **Elenchi → Impostazioni → Importa dati**. Seleziona il file e conferma di voler sostituire i dati locali attuali. Se il file richiede una versione più recente di Pairlist, aggiorna l’app prima di riprovare. Se Pairlist non riesce ad aprire il database locale, mostra l’errore e conserva il file del database. Scegli **Importa dati** sotto l’errore per ripristinare un’esportazione salvata.

### Usare l’app con un server {#using-the-app-with-a-server}

Inserisci l’origine HTTPS completa senza percorso, per esempio `https://tasks.example.org`. Per cambiare server usa **Cambia server** nella schermata di accesso o sotto il tuo nome utente. Gli account su server diversi sono separati.

**Prima di aggiornare la vecchia app WebView, aprila online e aspetta che tutte le modifiche in sospeso siano sincronizzate.** Se aggiorni l’app senza disinstallare la versione precedente, la nuova versione può riutilizzare il server e la sessione. Non può importare le modifiche non inviate rimaste nella memoria del browser.

Quando è aperta, l’app aspetta le modifiche dal server con il long polling. Trascina verso il basso in cima a un elenco per sincronizzare subito. WorkManager richiede una sincronizzazione in background ogni 15 minuti. Risparmio energetico, connettività e pianificazione di Android possono ritardarla. Dopo modifiche urgenti, apri l’app. Un allarme già programmato può ancora suonare prima che l’annullamento sia sincronizzato.

### Promemoria e feedback tattile {#reminders-and-touch-feedback}

- Android programma gli allarmi sul dispositivo e all’avvio aggiorna l’elenco in base all’ultima pianificazione salvata.
- Da **Elenchi**, apri **Impostazioni** o tocca il tuo nome utente, scegli **Attiva i promemoria** e consenti le notifiche e, per ricevere i promemoria all’ora esatta, anche sveglie e promemoria. Se le notifiche sono consentite ma sveglie e promemoria no, il pulsante dice **Consenti promemoria puntuali**. Con entrambi i permessi, il promemoria suona all’ora stabilita, come una sveglia. Finché c’è un promemoria programmato, Android mostra l’icona della sveglia nella barra di stato e indica il prossimo promemoria come prossima sveglia. Anche un orario scelto insieme alla data imposta il promemoria.
- Un promemoria mostra l’attività, il suo progetto e la scadenza, con tre pulsanti: **Completa**, **Pianifica** (scegli un’altra data senza aprire l’app) e **Posticipa**. Posticipare riguarda solo questo dispositivo e non modifica l’attività. La durata, da 5 minuti a un giorno, si sceglie in **Quando posticipata**. Un promemoria scaduto mentre il telefono era spento viene segnato come perso.
- Per impostare un promemoria per luogo, apri un’attività, tocca **Promemoria** e poi **In un luogo**. Su Android devi consentire a Pairlist di accedere **sempre** alla posizione precisa e attivare **Precisione della posizione**. Google Play Services controlla i luoghi sul dispositivo; la tua posizione non viene mai inviata al server di Pairlist. Il luogo scelto (nome, coordinate, raggio) è salvato con l’attività, quindi in un progetto condiviso lo vedono gli altri membri. La ricerca di un indirizzo usa il geocoder di Android, di solito quello di Google. Vengono controllati al massimo 100 luoghi, a partire dai più recenti. Android può segnalare un arrivo con qualche minuto di ritardo, e i dispositivi senza Google Play Services non lo segnalano.
- L’app vibra brevemente quando completi un’attività, tocchi il pulsante principale di una schermata o trascini l’elenco abbastanza da avviare la sincronizzazione. Una breve vibrazione segnala anche l’esito della sincronizzazione e dell’input vocale. Se tieni premuto il pulsante più, la vibrazione aumenta di intensità fino all’avvio dell’input vocale. Tutto segue l’impostazione **Feedback tattile** di Android; disattivala per tenere l’app silenziosa.

## Importare da Todoist {#import-from-todoist}

Apri il menu dell’account e scegli **Importa da Todoist**. Scegli un backup ZIP di Todoist oppure uno o più CSV di progetti in UTF-8. Con la connessione a un server, l’anteprima invia i file al tuo server Pairlist senza salvare l’archivio e senza creare progetti. In modalità locale, l’app legge i file sul tuo dispositivo. I limiti per ogni importazione sono 5 MiB di file in ingresso, 100 CSV, 8 MiB per i file CSV una volta decompressi e 15.000 righe.

- Seleziona i progetti, controlla le date e rinomina i progetti in conflitto. Per ogni progetto selezionato viene creato un nuovo progetto privato. Lo stesso vale per la posta in arrivo di Todoist se non è vuota. Su Android in modalità locale puoi rinominare i progetti nell’anteprima. I progetti restano privati e i nomi originali degli assegnatari sono conservati nelle note delle attività. Con la connessione a un server, usa **Progetto e condivisione** per aggiungere un utente Pairlist esistente e abbinare gli assegnatari a te o a quella persona. I nomi non abbinati restano nelle note. Dopo puoi aggiungere altri membri con **Condividi**.
- Sono supportate sezioni, attività annidate, descrizioni, priorità ed etichette nel testo. Le date riconosciute vengono inserite automaticamente. Controlla la prossima occorrenza suggerita per ogni ripetizione supportata. Un orario diventa un promemoria, a meno che non sia già trascorso e l’attività non sia ricorrente. I promemoria di Todoist, le date e gli orari non riconosciuti e i commenti alle attività restano nelle note. I commenti dei progetti compaiono nelle impostazioni del progetto, fino a 50.000 caratteri per progetto. I file allegati non vengono copiati.
- L’importazione è atomica. Pairlist riconosce i doppioni dall’ID del progetto Todoist nei nomi dei file del backup, oppure dal nome del progetto e dal contenuto del CSV. La finestra di conferma permette di annullare l’intero blocco per 15 minuti, finché i progetti non vengono modificati.
