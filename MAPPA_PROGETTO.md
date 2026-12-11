# DeepSheep - mappa del progetto

Guida ai file e alle cartelle applicative visibili nel progetto. L'inventario copre la radice, `src`, `public` e `.vscode`; non elenca uno per uno i contenuti generati di `.git`, `node_modules` e `dist`. Il contenuto locale di `.env` non viene riportato perché può contenere credenziali o configurazioni private.

## Cartelle

- **Radice del progetto**: contiene configurazione, documentazione e punti di ingresso della build.
- **`.git/`**: metadati e cronologia del repository Git; non fa parte dell'applicazione eseguita.
- **`.vscode/`**: preferenze dell'editor Visual Studio Code per questo workspace.
- **`node_modules/`**: dipendenze installate; viene ricostruita dal package manager e non si modifica a mano.
- **`dist/`**: risultato generato dalla build di Vite, destinato alla distribuzione.
- **`public/`**: risorse servite con URL diretti e copiate nella build senza essere importate dai moduli JavaScript.
  - **`public/icons/`**: icone e loghi usati nell'interfaccia.
  - **`public/images/`**: immagini SVG di sfondo.
- **`src/`**: codice sorgente dell'applicazione React.
  - **`src/assets/`**: immagini importate dai componenti e processate da Vite durante la build.
  - **`src/components/`**: componenti riutilizzabili.
    - **`src/components/features/`**: componenti legati alle funzionalità.
      - **`src/components/features/dive-sites/`**: filtro, scheda, form e operazioni sui siti di immersione.
    - **`src/components/ui/`**: elementi visuali condivisi, non legati a una singola pagina.
  - **`src/data/`**: dati statici per contenuti e navigazione.
  - **`src/layouts/`**: struttura comune che circonda le pagine.
  - **`src/pages/`**: componenti che rappresentano le schermate associate alle rotte.
  - **`src/routes/`**: componenti di controllo del routing, inclusa la protezione delle rotte.
  - **`src/services/`**: funzioni che isolano le richieste al backend.

## File nella radice

- **`.env`**: configurazione locale letta da Vite. Va mantenuta privata e non condivisa; questo documento non ne riporta i valori.
- **`.env.example`**: modello con i nomi delle variabili d'ambiente richieste, senza credenziali effettive.
- **`.gitignore`**: indica a Git quali file e cartelle non versionare, come dipendenze, build, configurazioni locali e appunti personali.
- **`package.json`**: nome e metadati del progetto, script (`dev`, `build`, `lint`, `preview`) e dipendenze runtime e di sviluppo.
- **`pnpm-lock.yaml`**: blocca le versioni risolte delle dipendenze, incluse quelle indirette, per installazioni riproducibili; è generato da pnpm.
- **`pnpm-workspace.yaml`**: configurazione di pnpm per il workspace e autorizzazioni specifiche di build delle dipendenze.
- **`vite.config.js`**: registra i plugin React e Tailwind, espone il server di sviluppo sulla rete locale e configura il proxy `/api` verso il backend.
- **`eslint.config.js`**: configura ESLint, le regole JavaScript/React Hooks e l'ambiente browser; esclude `dist`.
- **`index.html`**: documento HTML iniziale della SPA. Contiene il nodo `#root` e carica `src/main.jsx`.
- **`README.md`**: descrive il progetto, lo stack, le funzionalità e la roadmap.
- **`desktop.ini`**: metadati di visualizzazione usati da Windows; non è codice dell'app.
- **`MAPPA_PROGETTO.md`**: questa guida, con la funzione di cartelle e file.

## File in `.vscode/`

- **`.vscode/settings.json`**: personalizzazioni dell'editor per il workspace, tra cui colori e associazione dei file CSS a Tailwind CSS.

## File in `public/`

### `public/icons/`

- **`compass.svg`**: icona della voce About nella navigazione.
- **`fish.svg`**: icona del pesce usata come favicon.
- **`home.svg`**: icona della voce Home.
- **`lifebuoy.svg`**: illustrazione della pagina 404.
- **`logo.svg`**: marchio grafico mostrato nel logo e nel loader.
- **`timone.svg`**: icona della voce Account.

### `public/images/`

- **`background.svg`**: sfondo usato dal tema Abisso.
- **`background1.svg`**: sfondo usato dal tema predefinito.

## File in `src/`

### Ingresso, routing e stili

- **`src/main.jsx`**: avvia React nel nodo `#root`, importa gli stili globali, configura `Auth0Provider` e rende disponibile `App` dentro `StrictMode`.
- **`src/App.jsx`**: definisce il router, il layout condiviso, le rotte standard e dinamiche, le rotte protette e la pagina 404.
- **`src/index.css`**: importa Tailwind, definisce token di colore e temi, classi condivise (contenitore `app-container`, form, bottoni, card), animazioni e rispetto della preferenza di movimento ridotto.

### `src/assets/`

Immagini locali importate nei componenti: Vite le include nel processo di build, diversamente dai file in `public`.

- **`hero-dive.jpg`**: immagine hero della Home.
- **`hero-dive1.jpeg`**: immagine hero della pagina About.
- **`hero-dive3.jpg`**: immagine hero del catalogo.
- **`hero-dive4.jpg`**: immagine hero del dettaglio di un sito.

### `src/components/features/dive-sites/`

- **`CategoryFilter.jsx`**: carica le categorie e presenta il selettore; comunica al genitore l'ID scelto o `null` per tutte.
- **`DeleteDiveSite.jsx`**: gestisce conferma, richiesta di cancellazione, feedback e navigazione verso il catalogo.
- **`DiveSiteCard.jsx`**: mostra una scheda cliccabile collegata alla rotta di dettaglio; consente di scegliere il livello semantico del titolo.
- **`DiveSiteForm.jsx`**: gestisce caricamento dei dati, stato controllato dei campi, invio e notifiche; crea un sito se manca `updateId`, altrimenti carica e aggiorna quello esistente.
- **`FormFields.jsx`**: raccoglie i componenti riutilizzabili dei campi testo, area di testo, checkbox, file e select.

### `src/components/ui/`

- **`BubbleLoader.jsx`**: loader riutilizzabile con etichetta e semantica accessibile per lo stato di caricamento.
- **`Cards.jsx`**: raccoglie le card dell'interfaccia. `GlassyCardLg` e `GlassyCardSm` sono la card con `h1` per l'hero, nelle due dimensioni; `InfoCard` è la card di contenuto con label opzionale, titolo `h2`, descrizione e figli.
- **`CtaBanner.jsx`**: banner con titolo, testo e collegamento all'azione successiva.
- **`EmptyState.jsx`**: messaggio riutilizzabile per liste senza risultati, basato su `InfoCard`, con collegamento o contenuto opzionale.
- **`ErrorState.jsx`**: presentazione riutilizzabile di un errore, basata su `InfoCard`, con testo e possibile azione di recupero.
- **`HeroSection.jsx`**: cornice per le intestazioni visuali, con immagine, onda e contenuto figlio; esporta `HeroSectionLg` e `HeroSectionSm` per le due altezze.
- **`index.js`**: barrel file che riesporta i componenti della cartella, per importarli con una sola riga da fuori (`from "../components/ui"`). I file dentro `ui/` si importano tra loro direttamente, per evitare import circolari.
- **`LinkButton.jsx`**: rende un collegamento di React Router con stile e testo configurabili.
- **`Logo.jsx`**: collega il logo alla Home e aggiunge l'animazione delle bolle.
- **`Modal.jsx`**: contenitore visivo e semantico per una finestra modale.
- **`NiceWave.jsx`**: crea il bordo a onda con un `clipPath` SVG selezionabile e il collegamento Home su mobile.
- **`SheepBubbles.jsx`**: genera le bolle decorative animate; supporta numero, dimensioni e visualizzazione al passaggio del mouse.

### `src/data/`

- **`cardInfo.js`**: esporta i contenuti statici di Home e About, la roadmap e l'elenco delle tecnologie.
- **`navLinks.js`**: definisce le voci di navigazione, le icone e l'indicatore che distingue i link riservati.

### `src/layouts/`

- **`AppLayout.jsx`**: layout comune con header, area della rotta figlia (larghezza piena, spazio in fondo e spaziatura verticale tra i blocchi), notifiche Toastify e footer.
- **`AppHeader.jsx`**: navigazione responsive; filtra i link in base all'autenticazione e indica la rotta attiva.
- **`AppFooter.jsx`**: footer condiviso con anno aggiornato dinamicamente.

### `src/pages/`

- **`AboutPage.jsx`**: pagina informativa costruita con hero e contenuti statici provenienti da `cardInfo.js`.
- **`DiveSitesPage.jsx`**: catalogo con filtro, caricamento iniziale, stati vuoti/errore e caricamento progressivo.
- **`HomePage.jsx`**: pagina iniziale con hero, pilastri del progetto e invito a esplorare il catalogo; usa solo contenuti statici.
- **`LoginPage.jsx`**: avvia il reindirizzamento al login Auth0 e mostra un loader nell'attesa.
- **`NewDiveSitePage.jsx`**: contenitore del form usato per creare un sito, con il titolo in una card `GlassyCardSm`.
- **`NotFoundPage.jsx`**: pagina 404 con conto alla rovescia, navigazione automatica e collegamento manuale alla Home.
- **`SettingPage.jsx`**: rende disponibili le preferenze del tema a tutti; per gli utenti autenticati mostra anche il profilo Auth0 e consente il logout.
- **`SingleDiveSitePage.jsx`**: carica e mostra i dettagli del sito identificato dal parametro della rotta.
- **`UpdateDiveSitePage.jsx`**: passa l'ID della rotta al form condiviso per modificare un sito, con il titolo in una card `GlassyCardSm`.
- **`index.js`**: barrel file che riesporta le pagine per semplificarne gli import in `App.jsx`.

### `src/routes/`

- **`ProtectedRoute.jsx`**: attende la verifica Auth0, gestisce gli errori, reindirizza gli utenti non autenticati e mostra le rotte figlie agli utenti autorizzati.

### `src/services/`

- **`diveSiteApi.js`**: centralizza le richieste HTTP per siti, categorie e livelli di brevetto; fornisce operazioni GET/POST/PATCH/DELETE e gestione delle risposte.

## Distinzioni utili

- I file di **`public/`** si raggiungono tramite URL come `/icons/home.svg`; gli asset di **`src/assets/`** si importano nei moduli e Vite li elabora in build.
- Le **pages** compongono schermate, i componenti **features** implementano comportamenti di dominio, i componenti **ui** riutilizzano presentazioni e i **services** isolano la comunicazione HTTP.
- **`App.jsx`** collega le rotte; **`AppLayout.jsx`** mantiene la struttura comune; **`ProtectedRoute.jsx`** controlla l'accesso alle rotte riservate.
