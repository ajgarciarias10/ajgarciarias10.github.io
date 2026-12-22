# 08. Rehacer el asistente de terminal

- **Rama de salida:** `main`
- **Rama de trabajo:** `feature/active-projects-menu`
- **Ficheros en propiedad:** `assistant.js`, `app.js`, `index.html`, `blog/index.html`, `styles.css`, `tool/assistant.test.mjs`, `docs/BACKLOG.md`, `docs/trabajo/portfolio-veracidad/tickets/08-asistente-de-terminal.md`
- **No tocar:** `ipo/`, `graphqldesk/`, `assets/`, `firestore.rules`, `firebase.json`
- **Agente y modelo:** asistente de IA, por orden del dueño
- **Terminado cuando:** responde sobre todas las fichas de proyecto, `node --test tool/assistant.test.mjs` pasa y no hay errores de consola a 1280 y 375 px.

## Contexto

Orden del dueño (22/12/2026). El asistente no conocía CleverTracker, motor-agentico, Foodex ni Registro de Permisos, enlazaba a la dirección vieja de F1-BUGAMBRA y buscaba trozos de palabras («colaborar» contenía «lab» y respondía sobre IPO).

## Qué hacer

Sacar el asistente a `assistant.js`, con las respuestas de proyectos tomadas de los textos de las fichas. Sin red, sin dependencias y sin modelo de IA.

## Comentarios

Los repositorios de motor-agentico y Registro de Permisos son privados: el botón «Código Fuente» de sus fichas da 404 a las visitas. El asistente lo dice en vez de enlazar; las fichas no se han cambiado.
