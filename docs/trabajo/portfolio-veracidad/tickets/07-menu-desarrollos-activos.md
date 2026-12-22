# 07. Menú de desarrollos activos y ficha de CleverTracker

- **Rama de salida:** `main`
- **Rama de trabajo:** `feature/active-projects-menu`
- **Ficheros en propiedad:** `index.html`, `blog/index.html`, `app.js`, `styles.css`, `docs/BACKLOG.md`, `docs/trabajo/portfolio-veracidad/tickets/07-menu-desarrollos-activos.md`
- **No tocar:** `ipo/`, `graphqldesk/`, `assets/`, `firestore.rules`, `firebase.json`
- **Agente y modelo:** asistente de IA, por orden del dueño
- **Terminado cuando:** el menú enlaza a Estudio IPO, F1-BUGAMBRA y CleverTracker en escritorio y móvil, en EN y ES, sin errores de consola a 1280 y 375 px.

## Contexto

Orden del dueño (22/12/2026): agrupar en el menú los desarrollos activos (Estudio IPO, F1-BUGAMBRA y CleverTracker) y publicarlo. CleverTracker es una app web nueva en `https://ajgarciarias10.github.io/CleverTracker/`; no es la app Flutter retirada en el ticket 02.

## Qué hacer

1. Sustituir «estudio IPO» por un menú «activos» con los tres enlaces. En el cajón móvil, un grupo al final.
2. Añadir la ficha de CleverTracker y ajustar los contadores.

## Reglas que aplican

`AGENTS.md`: solo ficheros en propiedad, sin firmas de agente, publicación en `main` por orden expresa del dueño.

## Comentarios

La ficha de F1-BUGAMBRA sigue marcada como «Terminado»: cambiarla es decisión del dueño.

## Informe

- **Hecho:** menú «activos» en inicio y blog, grupo en el cajón móvil y ficha [11] de CleverTracker con los contadores al día.
- **Comprobado:** navegador headless a 1280, 960 y 375 px sin errores de consola ni desborde; los filtros muestran las fichas que indican sus contadores.
- **No comprobado:** un móvil real.
- **Segundo ajuste:** el menú se abre al pasar el ratón, con animación; con toque o teclado, al pulsar.
- **Ajuste posterior:** el HTML nuevo se veía con el CSS y el JS guardados en el navegador. Los dos llevan ahora `?v=`: hay que cambiarlo en `index.html` y `blog/index.html` cada vez que se toquen. El menú muestra además qué es cada proyecto.
