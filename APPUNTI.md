# Albero del Progetto (`webapp-react`)

## Struttura Completa

```text
webapp-react/                        # Radice del progetto
├── .git/                            # Dati interni e cronologia del repository Git
├── .vscode/                         # Impostazioni locali di Visual Studio Code
├── node_modules/                    # Dipendenze installate e cache degli strumenti
├── public/                          # File statici serviti direttamente e copiati nella build
├── src/                             # Codice sorgente dell’applicazione React
│   ├── assets/                      # Cartella per risorse importate dal codice (attualmente vuota)
│   ├── components/                  # Componenti riutilizzati dalle pagine
│   │   ├── features/                # Componenti legati a funzionalità specifiche
│   │   │   └── dive-sites/          # Componenti del catalogo dei siti di immersione
│   │   └── ui/                      # Elementi grafici condivisi
│   ├── data/                        # Dati statici utilizzati dall’interfaccia
│   ├── layouts/                     # Struttura condivisa e componenti collegati alle rotte
│   ├── pages/                       # Componenti associati alle pagine dell’app
│   ├── routes/                      # Componenti associati alle rotte dell'app
│   ├── services/                    # Comunicazione con servizi esterni
│   │   └── diveSiteApi.js           # Chiamate HTTP per catalogo, categorie e operazioni CRUD
│   ├── App.jsx                      # Definisce router, pagine e rotte protette
│   ├── index.css                    # Stili globali, tema e classi condivise
│   └── main.jsx                     # Avvia React e configura il provider Auth0
├── dist/                            # Risultato generato dalla build Vite (ignorato da Git)
---


## Cartella principale (Root)

- **package.json** --> Definisce gli scripts (dev, build, lint), le dependencies usate dall'app finale (React 19, React Router, Auth0, Tailwind v4, React Toastify) e le devDependencies usate solo in sviluppo (Vite, ESLint, tipi per VS Code).

### scripts:

• "dev": "vite": Avvia il server di sviluppo locale con ricaricamento istantaneo.
• "build": "vite build": Compila e ottimizza tutto il codice nella cartella dist/ pronto per essere messo online.
• "lint": "eslint .": Controlla tutto il codice per trovare errori di sintassi o cattive pratiche React.
• "preview": "vite preview": Avvia un server locale per testare la versione finale già compilata (dist/).

### dependecies:

• react e react-dom (v19): Il cuore di React (logica dei componenti + rendering nel browser).
• react-router (v8): Gestisce la navigazione tra le pagine senza ricaricare il browser.
• @auth0/auth0-react: Gestisce il login, logout, token e protezione delle rotte tramite Auth0.
• tailwindcss e @tailwindcss/vite (v4): Il framework CSS per lo styling tramite classi utility.
• react-toastify: Mostra le notifiche popup.

### devDependecies:

• vite e @vitejs/plugin-react: Il motore di sviluppo e build.
• eslint + plugin vari (react-hooks, react-refresh, globals): Il "correttore automatico" del codice.
• @types/react e @types/react-dom: Definizioni di tipo usate da VS Code per darti l'autocompletamento intelligente mentre scrivi codice.

- estensione yaml --> YAML (YAML Ain't Markup Language) è un formato di testo progettato per essere facilissimo da leggere e scrivere per gli esseri umani, usato quasi ovunque nello sviluppo web per i file di configurazione.
  Per organizzare i dati, YAML usa solo i due punti : e l'indentazione (gli spazi a inizio riga).
- **pnpm-lock.yaml** --> È il "registro esatto" di tutte le librerie installate nel progetto e delle loro versioni precise (fino all'ultima sottodipendenza). Serve a garantire che chiunque scarichi il progetto e lanci pnpm install, installi identiche versioni delle librerie usate, evitando che l'app si rompa per un aggiornamento imprevisto. (Non si modifica mai a mano).
- **pnpm-workspace.yaml** -->Serve a pnpm per configurare regole del progetto, nel mio progetto autorizzazione per auth0 di eseguire lo script di installazione...

- **vite.config.js** --> Configura Vite con i plugin per React e Tailwind. Imposta host: true per testare l'app da mobile sulla stessa rete Wi-Fi e crea un proxy su /api: intercetta le chiamate di diveSiteApi.js, le inoltra al backend (localhost:3000) evitando errori CORS e rimuove il prefisso /api dall'URL tramite rewrite.
  Un proxy è un intermediario che si mette in mezzo tra chi fa una richiesta (il client, app React nel browser) e chi deve rispondere (il server, cioè il backend su localhost:3000). Il frontend parla solo con il proxy, e il proxy parla con il backend per conto suo.

- **eslint.config.js** -->Configura ESLint su tutti i file .js e .jsx (ignorando dist/). Attiva le regole base di JavaScript, il controllo sugli Hook di React, la compatibilità con Vite Fast Refresh e abilita il supporto a JSX e alle variabili globali del browser (window, fetch).

- **index.html** --> Unica vera pagina della app, SPA; imposta lang="it", la favicon /icons/fish.svg, il viewport responsive e contiene <div id="root"> dove main.jsx monta l'applicazione React.

## Cartella public/ assets
Quando Vite compila lìapp per la bproduzione, i file in public/ vengono copiati così come sono, e raggiunti tramite URL diretto, mentre quelli in assets vengono elaborati, ottimizzati e rinominati perchè importati direttamente nel codice. I file in public, possono essere importati direttamente come precorsi url partendo dalla radice, i file in assets devono essere importati con import x from percorso "./assets/x.estensione".

Cosa fa Vite in build
File in public: vengono copiati pari pari dentro dist/ mantenendo il nome originale del file.
File in assets: vengono  elaborati, ottimizzati e viene aggiunto un codice casuale (hash) al nome (es. logo-B7x9kL.svg).

### Linee guida dimensioni immagini

| Tipo di immagine | Peso massimo consigliato | Larghezza consigliata | Formato ideale |
| :--- | :--- | :--- | :--- |
| **Hero a schermo intero** (`hero-dive.jpg`, ecc.) | **300 – 500 KB** | **1600 – 1920 px** | `.webp` o `.jpg` compresso |
| **Foto nelle card / anteprime** | **80 – 150 KB** | **600 – 800 px** | `.webp` o `.jpg` |
| **Icone e loghi** (`fish.svg`, `logo.svg`, sfondi) | **5 – 50 KB** | Vettoriale (qualsiasi) | `.svg` |


## Cartella src/ (Base)

- **main.jsx** --> Entry point del codice js, fa da ponte tra index e albero dei componenti react: importa fogli di stile, aggancia con id="root", e avvolge il componente radice App in eventuali provier globali che devono essere accessibili ovunque.
• StrictMode: Un wrapper di React attivo solo in sviluppo (non ha effetti in produzione). Serve a scovare bug nascosti: ad esempio esegue due volte il rendering dei componenti e gli useEffect per verificare che non ci siano effetti collaterali sporchi o API deprecate.
• createRoot: È l'API introdotta con React 18 per montare l'app nel DOM abilitando il rendering concorrente (Concurrent Rendering = rendering interrompibile e funzionalità moderne ). Prende il div root da index.html e ci renderizza dentro tutta l'interfaccia.
• Auth0Provider: Usa il pattern React Context per permettere a tutti i componenti figli di usare hook useAuth0() per sapere se utente è loggato e per ottenere i token.


- **App.jsx** --> Componente radice che definisce architettura funzionale dell'app, tramite:
• Routing: La mappa degli URL e a quali pagine corrispondono (trasformando una Single Page Application in un'app apparentemente multi-pagina senza ricaricare mai il browser).
    <BrowserRouter> -->componente contenitore principale, che si collega alla History del browser, ascolta i cambiamenti dell'url e trasmette i dati ai figli.
      <Routes> -->smistatore, raccoglie le singole definizioni di percorso, e sceglie
      quale pagina mostrare in base all'url.
        <Route>-->associa un percorso URL (path) a un componente React (element). Può assumere tre ruoli nel codice: standard, dinamica o wrapper (senza path)Non corrisponde a un URL specifico, ma funge da cornice o filtro attorno alle <Route> annidate al suo interno (che verranno iniettate nel suo <Outlet />).

• Layout condivisi: Strutture persistenti.
• Protezione delle rotte: Logiche che decidono chi può accedere a determinate schermate.

- **index.css** -->

## Cartella src/services/

- **diveSiteApi.js** -->

## Cartella src/data/

- **cardInfo.js** -->
- **navLinks.js** -->

## Cartella src/layouts/

- **AppLayout.jsx** -->
- **AppMobileNav.jsx** -->
- **AppFooter.jsx** -->
- **ProtectedRoute.jsx** -->

## Cartella src/pages/


- **index.js** --> Barrel File, file di aggregazione, che centralizza e ri-esporta in un unico punto tutti i componenti contenuti nella cartella. Usato per applicazioni piccole, in app più grnadi rallenta
- **HomePage.jsx** -->
- **AboutPage.jsx** -->
- **DiveSitesPage.jsx** -->
- **SingleDiveSitePage.jsx** -->
- **NewDiveSitePage.jsx** -->
- **UpdateDiveSitePage.jsx** -->
- **LoginPage.jsx** -->
- **SettingPage.jsx** -->
- **NotFoundPage.jsx** -->

## Cartella src/components/features/dive-sites/

- **CategoryFilter.jsx** -->
- **DiveSiteCard.jsx** -->
- **DiveSiteForm.jsx** -->
- **FormFields.jsx** -->
- **DeleteDiveSite.jsx** -->

## Cartella src/components/ui/

- **HeroSection.jsx** -->
- **GlassyCard.jsx** -->
- **InfoCard.jsx** -->
- **CtaBanner.jsx** -->
- **LinkButton.jsx** -->
- **Modal.jsx** -->
- **BubbleLoader.jsx** -->
- **ErrorState.jsx** -->
- **NiceWave.jsx** -->
- **SheepBubbles.jsx** -->
```
