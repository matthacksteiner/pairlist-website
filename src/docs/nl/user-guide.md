<!-- 0e4f8bde3db3 -->

# Handleiding

Zo gebruik je Pairlist in de browser en op Android. Voor het draaien van de server zie de [README](../README.md).

## Functies {#features}

**Taken en projecten**

- Op Android begint het paneel voor een nieuwe taak klein. Trek het omhoog voor een grote weergave met ruimte voor een lange titel, de beschrijving en subtaken, en trek het omlaag om het weer klein te maken of te sluiten.
- Nadat je een taak hebt toegevoegd, schuift de lijst ernaartoe als die nog niet in beeld is.
- Herhalende taken houden ook bij het ingaan van de zomer- en wintertijd de oorspronkelijke dag aan, met snelle invoer in het Engels en de taal van de interface (Duits, Frans, Spaans, Italiaans of Nederlands).
- Spraakinvoer: spreek meerdere taken tegelijk in, controleer ze en voeg ze allemaal toe, nadat je een spraakdienst hebt ingesteld.
- Subtaken op zoveel niveaus als je wilt, die samen met hun bovenliggende taak worden voltooid, herhaald en verwijderd.
- Subprojecten tot vier niveaus diep: klap ze in, zoek en beheer ze op de pagina **Projecten** en sleep ze naar een andere plek of een ander project.
- Opmerkingen en bijlagen bij elke taak (bestanden tot 5 MiB per stuk, opgeslagen in SQLite). In een gedeeld project zien de leden ze ook.
- Plak afbeeldingen van het klembord in nieuwe en bestaande taken.
- Importeren uit Todoist (back-up als ZIP of project-CSV’s).

**Weergaven en interface**

- Tik op het rondje van een taak om die te voltooien. Het rondje wordt gevuld en de titel doorgestreept, daarna verdwijnt de taak uit de lijst. Onderaan verschijnt de melding **Voltooid**, en met **Ongedaan maken** haal je de taak terug. In de browser blijft de melding staan zolang de muisaanwijzer of de toetsenbordfocus erop staat. Herhalende taken tonen in plaats daarvan hun volgende datum; in de browser biedt die melding ook **Ongedaan maken**.
- Agendaweergave, filters, favoriete projecten, slepen om de volgorde te wijzigen en een activiteitenoverzicht, per dag gegroepeerd, met filters op project, persoon, soort en datum.
- Een projectmenu achter de drie puntjes boven aan een geopend project: bewerken, aan favorieten toevoegen, een sectie toevoegen, delen, de link kopiëren, voltooide taken of activiteit tonen, verwijderen. Ook Inbox en Vandaag hebben zo’n menu voor voltooide taken en activiteit. Bij Vandaag gaat het alleen om die van vandaag. In de browser staan dezelfde puntjes ook naast elk project in de zijbalk. Je kunt het menu ook openen door met de rechtermuisknop op het project te klikken. Via dit menu voeg je een project erboven of eronder toe.
- Een menu bij elke taak met datum, prioriteit, herinnering, verplaatsen, dupliceren, kopiëren en verwijderen: klik met rechts op de taak, gebruik de drie puntjes of druk op `.`. Zijn er taken geselecteerd, dan geldt de wijziging voor alle geselecteerde taken. Op Android tik je op de taak om die te openen in een paneel dat van onderen in beeld schuift, met het menu achter de drie puntjes. Tik op de titel of beschrijving in het paneel om die daar direct te wijzigen; de wijziging wordt opgeslagen als je het veld verlaat of het paneel sluit. Verplaats je een taak naar een ander project, dan gaan de subtaken mee. Een subtaak waarvan de toegewezen persoon niet in het nieuwe project zit, is daarna niet meer toegewezen. Je hoeft de verplaatsing niet vooraf te bevestigen; de melding erna biedt **Ongedaan maken**. Wil je op Android meerdere taken tegelijk wijzigen, kies dan **Taken selecteren** in het menu boven aan een lijst, tik de taken aan en kies onderaan **Voltooien**, **Datum**, **Verplaatsen** of **Verwijderen**. Bij de eerste drie kun je **Ongedaan maken** kiezen; herhalende taken die naar hun volgende datum zijn doorgeschoven, blijven daar staan.
- In de browser heeft elke weergave en elk project een eigen adres. Met Vorige en Volgende ga je ertussen heen en weer, na herladen ben je op dezelfde plek en je kunt een weergave als bladwijzer bewaren. Is er een taak of ander dialoogvenster open, dan sluit Vorige dat eerst.
- Sneltoetsen in de browser: druk op `?` voor het overzicht, of open het via het accountmenu. Ze werken op de taak met de focus, anders op de taak onder de muis. `Z` maakt de laatste stappen ongedaan, behalve verwijderen.
- Interface in het Engels, Duits, Frans, Spaans, Italiaans en Nederlands, te wisselen in het accountmenu.
- Zeven thema’s met eigen kleuren en een eigen lettertype (Lemon, Lime, Neon, Amethyst, Brass, Lagoon, Coral), elk in een lichte en een donkere variant. Je kiest er een in het accountmenu; de keuze wordt gesynchroniseerd met de andere apparaten van je account. Licht of donker kies je per apparaat. In de Android-app krijgt ook het app-icoon de kleuren van het thema. Het verandert zodra je de app verlaat, en de app verdwijnt dan uit de lijst met recente apps; op sommige startschermen verdwijnt ook het app-icoon en moet je het opnieuw plaatsen.

**Herinneringen en synchronisatie**

- Offlinemodus in de browser met automatisch opnieuw synchroniseren en conflictdetectie (zie [offline.md](offline.md)).
- Web push voor browsers.
- Directe push op Android via een ‘Live’-service op de voorgrond, native alarmen en twee widgets voor het startscherm (een takenlijst en een knop om taken toe te voegen).
- Herinneringen op een locatie: als je ergens aankomt of vertrekt. De Android-app stelt ze in en bezorgt ze; de browser kan locaties hergebruiken die je al hebt.

## Accounts en uitnodigingen {#accounts-and-invitations}

Om je te registreren heb je een eenmalige uitnodigingscode nodig, die 24 uur geldig is. De enige uitzondering is het eerste account op Cloudflare: zolang er geen account bestaat, toont de app **Pairlist instellen** en vraagt hij om het installatiewachtwoord, de `ADMIN_TOKEN` die bij het uitrollen is gekozen. Een code maak je op de server met `node server/index.js invite` (met Docker: `docker compose exec -T app node server/index.js invite`). Het eerste account kan ook in de app codes maken via **Partner uitnodigen** in het accountmenu; andere accounts niet. De app toont de hele code met **Code kopiëren**, en **Delen** stuurt hem naar een andere app als het apparaat dat aanbiedt. Wachtwoorden hebben 10 tot 200 tekens.

Een account dat in de browser is aangemaakt, begint met een paar taken in de inbox die de basis uitleggen: taken voltooien, een hele taak op één regel typen en, waar van toepassing, taken inspreken, iemand uitnodigen en herinneringen aanzetten. Voltooi of verwijder ze als je klaar bent; ze komen niet terug.

Je kunt je wachtwoord niet per e-mail opnieuw instellen. Wie het wachtwoord is vergeten, kiest **Wachtwoord vergeten?** op het inlogscherm en voert een herstelcode en een nieuw wachtwoord in. Zo’n code krijg je op twee manieren:

- Een ingelogde gebruiker maakt er een aan onder **Herstelcode** in het accountmenu. Daarvoor is het wachtwoord nodig, de code is een jaar geldig en een nieuwe code vervangt de oude. **Code kopiëren** zet hem op het klembord; bewaar hem in een wachtwoordmanager.
- De beheerder maakt er een op de server met `node server/index.js recover USERNAME`. Die is 15 minuten geldig.

Na het opnieuw instellen is het account overal uitgelogd.

## Delen en projecten {#sharing-and-projects}

Elk project heeft één eigenaar en een willekeurig aantal leden. Maak een project met **Nieuw** naast Projecten. Open het, kies **Delen** en vul de exacte gebruikersnamen in van de mensen met wie je het wilt delen, gescheiden door komma’s. Iedereen die je noemt, heeft een account op je server nodig (zie hierboven). Onder het veld stelt Pairlist mensen uit je andere projecten voor die passen bij wat je typt; tik op een naam om die toe te voegen.

- Elk lid kan taken toevoegen, bewerken, voltooien, verplaatsen en verwijderen, reageren, bestanden toevoegen en secties toevoegen.
- Alleen de eigenaar kan het project hernoemen, verwijderen en de leden wijzigen. Via **Beheren** trek je de toegang in door een naam te verwijderen. Een verwijderd lid verliest meteen de toegang. Een taak die diegene open heeft, sluit bij de volgende synchronisatie, en taken die aan diegene waren toegewezen, zijn daarna niet meer toegewezen.
- Wijs een taak toe aan de eigenaar of een lid. **Beiden** (met twee personen) of **Iedereen** (met meer) betekent niemand in het bijzonder.
- **Meldingen** (de bel) toont taken die iemand anders aan jou heeft toegewezen, en door jou gemaakte of aan jou toegewezen taken die iemand anders heeft voltooid. Elke melding komt ook binnen als notificatie op apparaten waarop herinneringen zijn ingeschakeld. Heropen je de taak, dan verdwijnt de melding over de voltooiing, en **Markeren als gelezen** leegt de lijst. Subtaken die samen met hun bovenliggende taak zijn voltooid, tellen ook als voltooid.
- De inbox is privé. Verplaats je een taak naar je inbox, dan verdwijnt die met haar subtaken uit de gedeelde lijst.
- De activiteit hoort bij het project, dus nieuwe leden zien ook de regels van voor hun komst, tot 180 dagen terug. Daaronder vallen ook de titels van taken die je hebt verwijderd of uit het project hebt verplaatst.

Een Android-app van vóór de invoering van leden toont alleen het eerste lid en kan de leden alleen wijzigen van een project met hoogstens één lid; werk de app bij om er meer te beheren.

Een subproject maak je door in het projectvenster een **Hoofdproject** te kiezen. In de browser sleep je een project in de zijbalk of op de pagina **Projecten** (klik op de kop boven de lijst). In de Android-app open je **Lijsten → Projecten beheren** en sleep je aan de greep. Door opzij te schuiven verander je het niveau. Iedereen ordent de projecten voor zichzelf, dus een gedeeld project kan bij elk lid op een andere plek staan. Verwijder je een project, dan schuiven de subprojecten een niveau omhoog.

## Snelle invoer {#quick-input}

Typ een datum, project of prioriteit in de titel van een taak en Pairlist stelt ze voor je in. De invoer begrijpt altijd Engels, plus de taal van de interface: Duits bij een Duitse of Engelse interface, anders Frans, Spaans, Italiaans of Nederlands. **Titel letterlijk overnemen** laat de tekst ongewijzigd.

- `morgen 8 uur Thee zetten p1 #Thuis /Keuken @vroeg`
- `elke maandag om 9 uur Notities nalopen p3 @werk`
- `elke laatste vrijdag van de maand Afrekening` wordt herhaald op de laatste vrijdag van elke maand.
- `elke 3 dagen Planten water geven` houdt het geplande ritme aan.
- `elke! 3 dagen Planten water geven` telt vanaf de dag waarop je de taak voltooit.
- `elke werkdag om 7:30 uur Tas inpakken` geldt van maandag tot en met vrijdag, zonder rekening te houden met feestdagen.
- `over 3 maanden Tandarts`, `over twee weken`, `eind van de maand`, `volgend weekend` en `overmorgen avond` rekenen vanaf vandaag.
- `elke 3e maandag en laatste werkdag tot 31 dec Rapport` wordt herhaald op de genoemde dagen. De einddatum zelf telt nog mee.
- `every 2 hours Water drinken`, `elke ma, wo om 17 uur Sporten` en `elke 15e en laatste dag van de maand Huur` werken ook.
- `geen datum` of `no date` verwijdert de datum.
- Met een Franse interface `demain 9h Appeler Marie` of `tous les lundis Réunion`, met een Spaanse `pasado mañana por la tarde Dentista` of `cada 2 semanas Riego`, met een Italiaanse `domani alle 15 Chiamare Luca` of `ogni venerdì Spesa`, met een Nederlandse `morgenochtend Bakker` of `om de week Planten`.

Herkende delen worden tijdens het typen gemarkeerd. Na `#`, `/` en `@` verschijnt een lijst met projecten, secties of labels. Tik op een regel of kies die met de pijltjestoetsen en Enter. `#Inbox` (of de naam van de inbox in de taal van de interface) zet de taak in de inbox.

De herkenning werkt met vaste regels. Datums als 31.12.2027 en 2027-12-31 werken ook. Pairlist begrijpt gangbare datumaanduidingen in deze talen, maar geen tijdsduren zoals `for 45 min` en geen relatieve herinneringen zoals `!30 min before`. Een los getal als `24.12` telt alleen als datum aan het einde van de titel of na een woord als `op`. Als Pairlist een tijdstip herkent, stelt de app een herinnering in. Kies een bestaand project met `#` en een bestaande sectie van dat project met `/`. Nieuwe secties voeg je toe via het veld **Sectie**. Onbekende delen zoals `#123` of `/melk` blijven in de titel staan. De zoekfunctie vindt `@labels`. `p1` is de hoogste prioriteit, `p4` de laagste.

Een geopende taak en de lijsten tonen de velden met dezelfde tekens die je typt: `#Thuis`, `/Keuken`, `p1`, `@vroeg`, `!08:00` voor een herinnering en `+Anna` voor de persoon aan wie de taak is toegewezen. Klik of tik er in de geopende taak op om het te wijzigen; in de browser bewerk je project, sectie en labels direct ter plekke. Ook de rand van het rondje toont de prioriteit: die krijgt de kleur van de prioriteit en wordt dikker bij `p2` en `p1`. Waar je een prioriteit kiest, tonen drie balkjes het niveau, alle drie gevuld bij `p1` en geen enkel balkje bij `p4`.

## Spraakinvoer {#voice-input}

Spreek vrijuit, bijvoorbeeld ‘morgen om 9 uur de tandarts bellen, vrijdag de huur betalen, dat is urgent, en melk kopen voor thuis’, en Pairlist maakt er losse taken van met datum, prioriteit en project.

- Tik bij het toevoegen van een taak op de microfoon naast de knop voor opslaan, of houd op een telefoon de plusknop ingedrukt. In de browser kun je de spraakinvoer ook starten met `Shift+Q`; in de Android-app houd je het app-icoon lang ingedrukt en kies je **Taken inspreken**. Geef toegang tot de microfoon als daarom wordt gevraagd.
- Spreek en kies dan **Klaar** of druk op `Enter`. `Escape` wist de opname. Een opname stopt vanzelf na 5 minuten. In de Android-app vult de opname het scherm en zie je een voorbeeld van wat je kunt zeggen; de pijlknop is **Klaar**, het kruisje wist de opname. Heb je de opname gestart door de plusknop vast te houden, dan kun je de knop ingedrukt houden terwijl je spreekt. Laat je los, dan wordt de opname verstuurd. Schuif je je vinger van de knop, dan wordt de opname gewist. Laat je binnen een seconde na het begin van de opname los, dan blijft de opname actief en rond je af met de knoppen.
- **Taken controleren** toont per taak één regel, geschreven als [snelle invoer](#quick-input) met de herkende delen gemarkeerd. Wijzig een regel door te typen, verwijder er een met het kruisje en bekijk onder **Transcript** wat er is verstaan. **3 taken toevoegen** voegt ze allemaal toe. Daarvoor wordt niets opgeslagen. Herkent Pairlist geen taak, bijvoorbeeld omdat je alleen een datum hebt ingesproken, dan zie je bij het controleren een melding en het transcript; probeer het opnieuw en zeg wat er moet gebeuren.
- Taken komen in het geopende project, tenzij je een ander noemt. Namen van projecten, secties, personen en labels tellen alleen als ze al bestaan. Personen kun je toewijzen in gedeelde projecten.

In de lokale modus op Android open je **Lijsten → Instellingen → Spraakinvoer**. Voer het HTTPS-adres in van een OpenAI-compatibele spraakdienst, je API-sleutel en een taakmodel. Voeg een transcriptiemodel toe als het taakmodel tekst als invoer nodig heeft. De microfoon verschijnt zodra adres, sleutel en taakmodel zijn opgeslagen. Pairlist stuurt opnames via het netwerk rechtstreeks naar die dienst. De sleutel wordt op het apparaat bewaard. Voer hem opnieuw in nadat je lokale gegevens hebt teruggezet of geïmporteerd.

Gebruik je een Pairlist-server, dan stelt het eerste account de spraakdienst in via **Spraakinvoer** in het accountmenu. Je Pairlist-server stuurt opnames door naar de dienst. Andere accounts zien **Spraakinvoer** in hun instellingen als statusregel. Daar staat of de server het heeft ingesteld, maar ze kunnen het niet wijzigen. Zie [serverconfiguratie](configuration.md#voice-input).

## Herhalende taken en subtaken {#recurring-tasks-and-subtasks}

Voltooi je een herhalende taak, dan blijft de datum van de voltooide taak in de geschiedenis staan en wordt de eerstvolgende datum in de toekomst berekend. Gemiste datums worden overgeslagen. Een herhaling stopt als je **Geen** kiest, of na de einddatum onder **Eindigt**.

Op Android kun je de subtaken meteen bij een nieuwe taak typen: trek het paneel voor de nieuwe taak omhoog, of tik op de greep, en kies **Subtaak toevoegen**. Elke regel begrijpt datums, prioriteiten en labels, net als een titel.

Met **Subtaak toevoegen** in een geopende taak kun je die op zoveel niveaus als je wilt in subtaken verdelen; je typt ze na elkaar en vinkt ze daar direct af. Subtaken nemen project en sectie over. Wil je van een bestaande taak een subtaak maken, laat de taak dan inspringen in de lijst of kies in de geopende taak de **Bovenliggende taak**. Lijsten tonen hoeveel subtaken klaar zijn en kunnen ze inklappen. Voltooi je een taak, dan worden ook haar open subtaken voltooid, en **Ongedaan maken** in de melding heropent precies die. Schuift een herhalende taak door, dan staan haar subtaken weer open en verschuiven hun datums met hetzelfde aantal dagen. Subtaken met een eigen herhaling houden hun eigen ritme. Verwijder je een taak, dan worden haar subtaken ook verwijderd.

## Herinneringen in de browser {#reminders-in-the-browser}

De deadline bepaalt wat onder Vandaag en Binnenkort staat. Stel voor een eenmalige melding apart **Herinnering op** in. In een gedeeld project krijgt iedereen de herinneringen van niet-toegewezen taken. Herinneringen van toegewezen taken gaan naar de toegewezen persoon. Toewijzingen en voltooiingen door anderen komen ook als melding binnen (zie [Delen en projecten](#sharing-and-projects)). Tijdstippen van herinneringen volgen de tijdzone van het apparaat. Deadlines zijn kalenderdatums.

Open op elk apparaat je account, kies **Herinneringen inschakelen** en sta meldingen toe.

- Web push vereist HTTPS (of localhost) en een ondersteunde browser met toestemming. Pairlist accepteert alleen de pushdiensten van Chrome, Firefox, Safari en Edge.
- De server controleert elke tien seconden op herinneringen die aan de beurt zijn en probeert ze één keer te bezorgen. De bezorging hangt af van de pushdienst van de browser, dus er is geen garantie. Herinneringen die tijdens een onderbreking zijn gemist, worden niet alsnog bezorgd.
- Pairlist controleert een actief pushabonnement wanneer je inlogt, de app opent of terugkeert naar de pagina en ook nadat de verbinding is verbroken. Ontbreekt de toestemming, dan toont de app een hint. Sta meldingen toe in de browserinstellingen en tik vervolgens op de hint. Uitloggen verwijdert de lokale activering.

## Nieuwe versies in de browser {#new-versions-in-the-browser}

Pairlist laat het weten als er iets is veranderd. **✕** verbergt de hint.

- **Nieuwe versie van Pairlist: opnieuw laden** staat boven je lijst in een open tabblad nadat de server is bijgewerkt. Tik erop om de nieuwe versie te laden. Niet-verzonden wijzigingen blijven bewaard.
- **Nieuw in Pairlist** staat na een update één keer in elke browser boven je lijst. Tik erop om te lezen wat er nieuw is. **Wat is er nieuw** in het accountmenu toont alles nog eens.
- **Je server bijwerken** staat onder in de zijbalk als er een nieuwere versie voor de server is, alleen bij het eerste account, dat de server beheert. Klik erop om te lezen wat er nieuw is en de commando’s voor de update te kopiëren. Er wordt niets bijgewerkt tot je ze uitvoert. Heb je het verborgen, dan blijft het weg tot een latere versie meer te melden heeft. De regel in het accountmenu blijft staan. Telefoons hebben geen zijbalk en tonen alleen die regel.

Een versie met alleen kleine verbeteringen toont geen hint.

## Android-app {#android-app}

De native app vereist Android 8 of nieuwer. Bij de eerste start toont een korte introductie de belangrijkste functies: een hele taak op één regel typen, taken inspreken, delen en herinneringen. Veeg erdoorheen of tik op **Overslaan**. Daarna vraagt de app hoe je Pairlist wilt gebruiken: **Alleen op deze telefoon** of **Met mijn server**. Met een server vul je het adres in; **Overslaan, alleen op deze telefoon gebruiken** start zonder server en **Zo zet je er een op** laat zien hoe je een server kunt draaien. Met een server log je daarna in of maak je je account aan. Wil je de introductie nog eens zien, open dan **Lijsten**, tik op **Instellingen** (met een server: je gebruikersnaam) en kies **Introductie tonen**. Download de app van de [releasepagina](https://github.com/matthacksteiner/pairlist/releases), of bouw hem zelf zoals beschreven in [android.md](android.md).

Deel een link of tekst vanuit een andere app en kies **Pairlist**: het paneel voor een nieuwe taak opent boven die app, met de tekst al ingevuld. De titel van een pagina wordt de taaknaam en de link de beschrijving. **Titel letterlijk overnemen** staat eerst aangevinkt, zodat woorden in de gedeelde tekst geen datum, project of labels instellen; schakel deze optie uit om Pairlist die gegevens wel te laten herkennen. De taak gaat naar de inbox, tenzij je vóór het opslaan een ander project kiest. Sla je op of sluit je het paneel, dan ben je weer in de app van waaruit je hebt gedeeld.

### De Android-app bijwerken {#updating-the-android-app}

Heeft een nieuwe versie iets nieuws voor je, dan staat boven je lijst **Nieuwe versie beschikbaar**. Tik op **Bekijken** om te lezen wat er nieuw is en op **Bijwerken** om te installeren. Er wordt niets geïnstalleerd totdat je tikt. De eerste keer vraagt Android je om Pairlist toe te staan apps te installeren: tik op **Instellingen openen**, sta het toe en ga terug. Afhankelijk van de Android-versie en de telefoon vraagt het systeem het nog een keer. Pairlist sluit voor de update; open de app daarna opnieuw. Je taken, niet-verzonden wijzigingen en instellingen blijven bewaard.

- **✕** en **Later** verbergen de regel tot een latere versie meer te melden heeft. **Update beschikbaar** onder **Lijsten → Instellingen** (met een server: je gebruikersnaam) blijft staan, ook bij versies met alleen kleine verbeteringen.
- Vereist de nieuwe versie een nieuwere server dan de jouwe, dan meldt de app dat in plaats van **Bijwerken** aan te bieden. Werk eerst de server bij.
- **Wat is er nieuw** op dezelfde plek toont de wijzigingen in de versie die je hebt.
- Wanneer je de app opent, controleert die hoogstens één keer per dag op GitHub of er updates zijn. Zet **Naar updates zoeken** uit als je dat niet wilt, of als een andere app zoals Obtainium Pairlist actueel houdt.

Dit werkt met de versies van de [releasepagina](https://github.com/matthacksteiner/pairlist/releases). Een versie die je zelf hebt gebouwd of ondertekend, zoekt niet naar updates. Versies van vóór deze functie moet je nog één keer handmatig bijwerken.

### De app zonder server gebruiken {#using-the-app-without-a-server}

**Alleen op deze telefoon** opent je inbox zonder account. Taken, projecten, herinneringen, opmerkingen en bijlagen staan op je telefoon. Herhalende taken, agenda’s, filters, activiteit, widgets en de Todoist-import werken ook in deze modus. Bij het openen van de lokale database wordt activiteit ouder dan 180 dagen verwijderd.

Voor delen, taken toewijzen, het filter **Toegewezen aan**, uitnodigingen, synchronisatie tussen apparaten en Live-meldingen is een server nodig. Om over te stappen open je **Lijsten → Instellingen → Verbinden met een server**. Je lokale taken blijven op je telefoon als je verbinding maakt. Wil je ernaar terug, kies dan **Alleen op deze telefoon** via **Andere server**.

### Back-up maken en lokale gegevens terugzetten {#backing-up-and-restoring-local-data}

Staat de Android-back-up aan op je telefoon, dan kan Android de lokale Pairlist-database in je Google-account bewaren en meenemen bij een overdracht naar een ander apparaat. Heb je alles op een nieuwe telefoon teruggezet, kies dan **Alleen op deze telefoon** om de teruggezette taken te openen. De automatische cloudback-up heeft een limiet van 25 MiB. Pairlist toont een herinnering in de instellingen als je database groter is.

Wil je zelf een kopie bewaren, open dan **Lijsten → Instellingen → Gegevens exporteren** en kies waar Android het bestand `pairlist-YYYY-MM-DD.pairlist` moet opslaan. Het bevat je lokale gegevens, inclusief bijlagen. Bewaar het bestand op een plek waar anderen er geen toegang toe hebben.

Om een bestand terug te zetten kies je **Alleen op deze telefoon** en open je **Lijsten → Instellingen → Gegevens importeren**. Kies het bestand en bevestig dat je de huidige lokale gegevens wilt vervangen. Vereist het bestand een nieuwere versie van Pairlist, werk dan eerst de app bij en probeer het opnieuw. Kan Pairlist je lokale database niet openen, dan toont de app de fout en bewaart hij het databasebestand. Kies **Gegevens importeren** onder de foutmelding om een opgeslagen export terug te zetten.

### De app met een server gebruiken {#using-the-app-with-a-server}

Vul het volledige HTTPS-adres in zonder pad, bijvoorbeeld `https://tasks.example.org`. Met **Andere server** op het inlogscherm of onder je gebruikersnaam wissel je van server. Accounts op verschillende servers staan los van elkaar.

**Werk je bij vanaf de oude WebView-app, open die dan eerst online en laat alle openstaande wijzigingen synchroniseren.** Bij een update over de oude app heen kan de nieuwe app je server en sessie overnemen. Niet-verzonden bewerkingen uit de browseropslag kan hij niet importeren.

Zolang de app open is, wacht hij met long polling op wijzigingen van de server. Trek boven aan een lijst naar beneden om direct te synchroniseren. WorkManager vraagt elke 15 minuten een synchronisatie op de achtergrond aan. Batterijbesparing, de verbinding en de planning van Android kunnen die vertragen. Open de app na dringende wijzigingen. Een eerder gepland alarm kan nog afgaan voordat de annulering is gesynchroniseerd.

### Herinneringen en trilfeedback {#reminders-and-touch-feedback}

- Android plant alarmen lokaal en bouwt bij het opstarten de lijst opnieuw op uit de laatst opgeslagen planning.
- Open vanuit **Lijsten** de **Instellingen** of tik op je gebruikersnaam, kies **Herinneringen inschakelen** en sta meldingen toe en, voor een exacte timing, ook wekkers en herinneringen. Zijn meldingen toegestaan maar wekkers en herinneringen niet, dan heet de knop **Herinneringen op tijd toestaan**. Met beide gaat een herinnering af als een wekker: op tijd, en zolang er een gepland staat, toont Android het wekkerpictogram in de statusbalk en de volgende herinnering als volgende wekker. Kies je tegelijk met de datum een tijdstip, dan wordt ook de herinnering ingesteld.
- Een herinnering toont de taak, het project en de deadline, met drie knoppen: **Voltooien**, **Plannen** (een andere datum kiezen zonder de app te openen) en **Uitstellen**. Uitstellen geldt alleen voor dit apparaat en laat de taak ongewijzigd. De duur, van 5 minuten tot een dag, kies je onder **Bij uitstellen**. Een herinnering die had moeten afgaan terwijl de telefoon uitstond, wordt als gemist gemarkeerd.
- Voor een herinnering op een locatie open je een taak, tik je op **Herinnering** en dan op **Op een locatie**. Android heeft **altijd** toegang tot de exacte locatie nodig en **Locatienauwkeurigheid** moet aanstaan. Google Play-services houdt de locaties op het apparaat in de gaten; je positie wordt nooit naar de Pairlist-server gestuurd. De gekozen locatie (naam, coördinaten, straal) wordt bij de taak opgeslagen, dus in een gedeeld project zien de andere leden die. Een adres zoeken gaat via de geocoder van Android, meestal die van Google. Er worden tot 100 locaties in de gaten gehouden, de nieuwste eerst. Android kan een aankomst een paar minuten te laat melden, en apparaten zonder Google Play-services melden die niet.
- De app reageert op belangrijke momenten met een korte trilling: een taak voltooien, de hoofdknop van een scherm, ver genoeg trekken om te synchroniseren, de uitkomst van de synchronisatie en het resultaat van spraakinvoer. Houd je de plusknop vast, dan wordt de trilling steeds sterker tot de spraakinvoer start. Alles volgt de Android-instelling **Aanraakfeedback**; zet die uit om de app stil te houden.

## Importeren uit Todoist {#import-from-todoist}

Open je accountmenu en kies **Importeren uit Todoist**. Kies een Todoist-back-up als ZIP of een of meer project-CSV’s in UTF-8. Als je met een server bent verbonden, stuurt Pairlist bij het tonen van de voorvertoning de bestanden naar je eigen Pairlist-server, zonder het archief op te slaan of projecten aan te maken. In de lokale modus leest de app de bestanden op je apparaat. Per import gelden deze limieten: 5 MiB aan invoerbestanden, 100 CSV’s, 8 MiB aan CSV-bestanden na uitpakken en 15.000 rijen.

- Selecteer projecten, controleer datums en geef projecten met conflicterende namen een andere naam. Voor elk geselecteerd project wordt een nieuw privéproject aangemaakt. Dat geldt ook voor een niet-lege Todoist-inbox. Op Android in de lokale modus kun je projecten hernoemen in de voorvertoning. Projecten blijven privé en de oorspronkelijke namen van toegewezen personen blijven in de taaknotities staan. Met een serververbinding voeg je via **Project en delen** (op Android **Project & delen**) een bestaande Pairlist-gebruiker toe en koppel je toegewezen personen aan jezelf of aan die persoon. Niet-gekoppelde namen blijven in de notities. Meer leden voeg je daarna toe met **Delen**.
- Secties, geneste taken, beschrijvingen, prioriteiten en labels in de tekst worden ondersteund. Herkende datums worden ingevuld. Controleer bij elke ondersteunde herhaling de voorgestelde volgende datum. Een tijdstip wordt een herinnering, behalve een verstreken tijdstip bij een eenmalige taak. Todoist-herinneringen, niet-herkende planningen en opmerkingen bij taken blijven in de notities. Projectopmerkingen verschijnen in de projectinstellingen, tot 50.000 tekens per project. Bijlagen worden niet gekopieerd.
- De import is atomair. Pairlist herkent herhaalde imports aan het Todoist-project-ID in de bestandsnamen van een back-up, of aan de projectnaam en de inhoud van de CSV. In het bevestigingsvenster kun je de hele reeks 15 minuten lang ongedaan maken, zolang de projecten niet zijn gewijzigd.
