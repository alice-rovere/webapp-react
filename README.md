1. Panoramica Generale

L'applicazione è una SPA React (React 19, React Router 8, Tailwind CSS v4, Vite 8) per la consultazione e gestione CRUD di un catalogo di siti di immersione (Dive Sites), collegata a un backend REST su http://localhost:3000 (.env).

Routing (App.jsx): tutte le rotte sono wrappate in AppLayout.jsx:
/ → HomePage.jsx
/about → AboutPage.jsx
/dive-sites → DiveSitesPage.jsx (lista paginata a blocchi di 9)
/dive-sites/:id → SingleDiveSitePage.jsx (dettaglio + eliminazione)
/new-dive-site → NewDiveSitePage.jsx
/update-dive-site/:id → UpdateDiveSitePage.jsx

- → NotFound.jsx
  Servizi API (diveSiteApi.js): wrapper request() su fetch con gestione degli errori HTTP e supporto 204 No Content.
