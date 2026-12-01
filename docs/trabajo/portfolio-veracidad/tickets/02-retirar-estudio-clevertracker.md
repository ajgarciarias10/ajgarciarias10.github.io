# 02. Retirar el estudio de usabilidad de CleverTracker del IPO Study Lab

- **Rama de salida:** `fix/portfolio-verified-claims`
- **Rama de trabajo:** `fix/portfolio-verified-claims`
- **Ficheros en propiedad:** `ipo/usabilidad-clevertracker.html`, `ipo/test-clevertracker.html`, `ipo/preguntas-clevertracker.js`, `ipo/capturas-clevertracker/`, `ipo/preguntas-globales.js`, `ipo/index.html`, `ipo/generador.html`, `ipo/generador.js`, `ipo/nav.js`, `ipo/tests/progreso.cjs`, `ipo/README.md`, `index.html`, `assets/README.md`, `docs/trabajo/portfolio-veracidad/tickets/02-retirar-estudio-clevertracker.md`
- **No tocar:** `ipo/usabilidad-f1.html`, `ipo/capturas-f1/`, `firestore.rules`, `firebase.json`
- **Agente y modelo:** asistente de IA, con revisión del dueño
- **Terminado cuando:** no queda ninguna página, pregunta, pestaña ni enlace de CleverTracker en el sitio; los tests de `ipo/tests/` pasan; el portfolio carga sin errores de consola a 1280 y 375 px.

## Contexto

Decisión del dueño (01/12/2026): CleverTracker se borró y el estudio de usabilidad sobre él se retira del IPO Study Lab. El informe de F1-BUGAMBRA se mantiene, y el enlace «Usability Audit» de la tarjeta del portfolio pasa a apuntar a él, que es lo que describe su texto.

## Qué hacer

Borrar el informe, el test, su banco y sus capturas; quitar las 10 preguntas «Caso práctico · Auditoría CleverTracker» del banco global, la pestaña del generador, la casilla del inicio y las referencias en navegación, tests y README.

## Reglas que aplican

AGENTS.md: solo los ficheros en propiedad; las capturas de `ipo/` solo se tocan con el dueño (aquí se borran por orden suya); sin firmas de agente; solo el dueño integra en `main`.

## Comentarios

Las respuestas ya guardadas en `ipo_tests_v1` de preguntas de CleverTracker se quedan en el almacenamiento del navegador sin pregunta asociada; no se ha comprobado cómo las muestra el historial.

## Informe

- **Hecho:** borrados `usabilidad-clevertracker.html`, `test-clevertracker.html`, `preguntas-clevertracker.js` y `capturas-clevertracker/`; retiradas 10 preguntas del banco global (442 → 432), la pestaña del generador, la casilla del inicio, la coincidencia de `nav.js` y las filas de `assets/README.md`; el enlace del portfolio apunta a `ipo/usabilidad-f1.html`.
- **Comprobado:** `ipo/tests/*.cjs` 29/29; `node --check ipo/preguntas-globales.js`; navegador headless sin errores.
- **Visto aparte (no corregido, ya ocurre en `main`):** `ipo/index.html` lanza `Cannot read properties of null (reading 'after')` al cargar.
- **No comprobado:** el historial de progreso de un navegador que ya tenía respuestas de CleverTracker.
