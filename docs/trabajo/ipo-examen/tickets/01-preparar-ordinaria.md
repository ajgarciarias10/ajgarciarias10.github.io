# 01. Preparar el examen de la Ordinaria I

- **Rama de salida:** `feature/ipo-memorizar`
- **Rama de trabajo:** `feature/ipo-examen`
- **Ficheros en propiedad:** `ipo/actividades-datos.js`, `ipo/preguntas-cortas.js`, `ipo/cortas.js`, `ipo/examen.html`, `ipo/examen.js`, `ipo/problemas.html`, `ipo/problemas.js`, `ipo/examen-logica.js`, `ipo/examen-datos.js`, `ipo/cuenta-datos.js`, `ipo/nav.js`, `ipo/index.html`, `ipo/estilo.css`, `ipo/README.md`, `ipo/tests/memoria.cjs`, `ipo/tests/cortas.cjs`, `ipo/tests/examen.cjs`, `docs/trabajo/ipo-examen/tickets/01-preparar-ordinaria.md`
- **No tocar:** los bancos de preguntas de test, `firestore.rules`
- **Terminado cuando:** se puede hacer un simulacro de test y cortas, y cada problema en su propia página, a 1280 y 375 px, y todo Memorizar cita una página del temario.

## Contexto

El profesor ha anunciado que el examen final de la Ordinaria I tendrá preguntas tipo test, preguntas cortas y problemas similares a los del seminario. El dueño aportó el temario (IPO2627.pdf), el Seminario 1, los ejercicios propuestos y exámenes de 2017 a 2023.

## Reglas que aplican

- El temario actual manda: lo que cayó en exámenes antiguos y ya no está en IPO2627.pdf no entra (User Action Notation, redes de Petri y gramáticas).
- No se copian diapositivas, capturas ni enunciados: los problemas se redactan de nuevo, porque la web es pública.
- Se distingue la solución que sigue al profesor de la que es una propuesta.

## Comentarios

- Memorizar incluía contenido ajeno al temario (Fitts, Hick, Gestalt, SUS, severidad, POUR y ratios de contraste). Se ha sustituido y una prueba impide que vuelva.
- `datos-evaluacion.js` y `guia-estudio.html` aún contienen parte de ese contenido, y 15 preguntas de test de los temas 8 a 10 no citan página.
- El dueño pidió que los problemas fueran aparte: tienen página propia y no entran en el simulacro.
