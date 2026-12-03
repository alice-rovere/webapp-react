# 🐑🤿 DeepSheep — Dive Sites Catalog

**DeepSheep** è una Single Page Application (SPA) sviluppata come progetto finale per il corso di **AI Web Development**.  
Permette a subacquei e appassionati di esplorare, consultare e gestire un catalogo relazionale di siti di immersione.

> _Il nome e il logo (una pecora con maschera da sub) nascono da una passione personale: l'idea è portare curiosità, preparazione e un pizzico di leggerezza nell'esplorazione dei fondali._

---

## 🛠️ Stack Tecnologico

- **Frontend:** React 19, React Router, Tailwind CSS v4, Vite
- **Backend:** REST API (`http://localhost:3000`) con operazioni CRUD complete
- **Design & Grafica:** Componenti UI modulari, animazioni CSS pure e icone vettoriali personalizzate create con **Inkscape**

---

## ✨ Funzionalità Attuali (MVP)

- **Catalogo Siti di Immersione (`/dive-sites`):** Lista paginata a blocchi di 9 elementi con caricamento progressivo.
- **Scheda Tecnica Dettagliata (`/dive-sites/:id`):** Profondità massima, possibilità di immersione notturna, specie marine avvistabili, mappa schematica da briefing, categoria e brevetto richiesto.
- **Gestione CRUD (`/new-dive-site`, `/update-dive-site/:id`):** Creazione, modifica ed eliminazione (con modale di conferma) dei siti di immersione.
- **UI & Micro-interazioni:** Navigazione responsive (bottom bar su mobile, sticky header su desktop), separatori a onda (`NiceWave`) e animazioni a bolle (`SheepBubbles`, `BubbleLoader`).

---

## 🚀 Roadmap & Evoluzioni Future

### 1. Autenticazione e Gestione Ruoli (Auth0)

- **Visitatori:** Consultazione libera di tutto il catalogo.
- **Subacquei Registrati:** Possibilità di salvare i siti preferiti e lasciare una **valutazione rapida a stelline (1–5 ⭐)** senza alterare i dati tecnici.
- **Dive Center Verificati:** Gli unici autorizzati a creare e aggiornare le schede tecniche dei fondali per garantire affidabilità e sicurezza.

### 2. Database Dive Center & Contatti

- Nuova entità `DiveCenter` collegata ai `DiveSite` (relazione `N:N`) con link al sito ufficiale, contatti e posizione, per sapere subito a quale centro appoggiarsi per organizzare l'uscita.

### 3. Mappa Geografica Interattiva & Filtri Avanzati

- Affiancare alla **mappa statica da briefing** (`mapUrl`) una **cartina geografica zoomabile** (Leaflet / OpenStreetMap) basata su coordinate GPS.
- Filtri combinati per località, categoria di fondale, immersione notturna e livello di brevetto.

### 4. Equivalenze Brevetti & Galleria Foto

- Tabella comparativa tra le principali didattiche subacquee (**PADI, SSI, CMAS, FIPSAS**) legata alle profondità massime.
- Supporto per 1–2 foto reali del fondale per ogni sito.

### 5. Atlante Marino & Meteo

- Collegamento dei tag `marineLife` alle API gratuite di **iNaturalist** / **WoRMS** per mostrare foto e schede biologiche delle specie avvistate.
- Integrazione futura con API meteomarine per consultare correnti, vento e stato del mare in tempo reale.
