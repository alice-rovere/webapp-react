# 🐑🤿 DeepSheep — Dive Sites Catalog

**DeepSheep** è una Single Page Application (SPA) sviluppata come progetto finale per il corso di **AI Web Development**.  
Permette a subacquei e appassionati di esplorare e consultare liberamente un catalogo relazionale di siti di immersione. La gestione dei contenuti è pensata per un unico amministratore autenticato.

---

## Stack Tecnologico

- **Frontend:** React 19, React Router, Tailwind CSS v4, Vite
- **Backend:** REST API con operazioni CRUD complete
- **Design & Grafica:** Componenti UI modulari, animazioni CSS pure e icone vettoriali personalizzate create con **Inkscape**, utilizzo di Toastify per notifiche creazione/modifica/cancellazione sito di immersione
- **Sicurezza** Auth0

---

## Configurazione

Copia `.env.example` in `.env` e sostituisci i segnaposto con i valori della tua configurazione Auth0 e il percorso di accesso desiderato. Il valore `/api` usa il proxy Vite durante lo sviluppo.

Gli errori mostrati nell'interfaccia usano messaggi generici, senza riportare i dettagli delle risposte API o di Auth0. Le risposte HTTP restano comunque visibili nel browser: anche il backend deve evitare di includere informazioni sensibili.

---

## Funzionalità Attuali

- **Catalogo Siti di Immersione (`/dive-sites`):** Lista paginata a blocchi di 9 elementi con caricamento progressivo.
- **Scheda Tecnica Dettagliata (`/dive-sites/:id`):** Profondità massima, possibilità di immersione notturna, specie marine avvistabili, mappa schematica da briefing, categoria e brevetto richiesto.
- **Gestione CRUD (`/new-dive-site`, `/update-dive-site/:id`):** Area riservata alla creazione, modifica ed eliminazione (con modale di conferma) dei siti di immersione, destinata all'amministratore.
- **UI & Micro-interazioni:** Navigazione responsive (bottom bar su mobile, sticky header su desktop), separatori a onda (`NiceWave`) e animazioni a bolle (`SheepBubbles`, `BubbleLoader`).

---

## Roadmap & Evoluzioni Future

### 1. Catalogo Dive Center & Contatti

- Aggiungere un catalogo dei Dive Center con sito ufficiale, contatti e posizione, collegato ai siti di immersione per aiutare i visitatori a organizzare le uscite.

### 2. Collaborazione con i Dive Center

- Prevedere un contatto via email per i centri interessati a collaborare. Il team potrà inviare loro un modulo da compilare con le informazioni sui siti; l'amministratore le revisionerà prima di inserirle nel catalogo.
- La collaborazione non prevede accessi di gestione o pubblicazione diretta da parte dei Dive Center. Il contatto email e il modulo sono ancora da definire.

### 3. Mappa Geografica Interattiva & Filtri Avanzati

- Affiancare alla **mappa statica da briefing** (`mapUrl`) una **cartina geografica zoomabile** (Leaflet / OpenStreetMap) basata su coordinate GPS.
- Filtri combinati per località e livello di brevetto.

### 4. Galleria Foto

- Supporto per foto reali del fondale per ogni sito.

### 5. Atlante Marino & Meteo

- Collegamento dei tag `marineLife` alle API gratuite di **iNaturalist** / **WoRMS** per mostrare foto e schede biologiche delle specie avvistate.
- Integrazione futura con API meteomarine per consultare vento e stato del mare in tempo reale.
