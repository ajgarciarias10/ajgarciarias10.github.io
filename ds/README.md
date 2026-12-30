# DS Study Lab

Study site for Software Design (Diseño de Software, University of Jaén, 2026–27).
Plain HTML, CSS and JS: no dependencies and no build step. The interface is in Spanish.
It started as a copy of parts of `ipo/`, but shares no code with it.

## Sections

- **Hoy** (`index.html`): what to do next and days left until the exam (15 January 2027).
- **Temas** (`temas.html`): each topic in order: lesson, cards, test and short questions.
  Also `leccion.html`, `test.html`, `memorizar.html` and `patrones.html`.
- **Examen**: `examen.html` (mock exam), `problemas.html`, `guias.html` (six-step method per exercise
  type, with a pattern detector), `casos.html` (guided practical cases) and `cortas.html`.
- **Progreso** (`progreso.html`): results, JSON backup, slides and Google account.

Mock exam: 2 hours, 15 test questions (+0.2 / −0.1 / 0 if blank, never below 0),
2 short questions and 3 problems from one statement (2 + 2 + 1). A problem without
justified decisions scores 0. It is graded with a checklist, not automatically.

## Content

| File | Holds |
|---|---|
| `curso.js` | topics, sources and page counts |
| `preguntas-banco.js`, `preguntas-extra.js` | test questions; the right option comes first and is shuffled when shown |
| `cortas-datos.js` | short questions with model answer and key ideas |
| `lecciones-datos.js` | lessons, split into sections |
| `tarjetas-datos.js`, `rapidas-datos.js` | cards, true/false and fill-in |
| `patrones-datos.js` | 9 GRASP, 6 GoF, the rest of the GoF catalogue and "which pattern?" cases |
| `problemas-datos.js` | exam statements and syllabus exercises, with proposed solutions |
| `guias-datos.js` | guides, pattern detector and the six steps of each exercise |
| `casos-datos.js` | practical cases, written for this site |
| `videos-datos.js` | external YouTube playlist, linked from the pattern cards |

Every item cites a page. `p` is a number (page of its own topic) or `source:page`,
for example `P2.5:9` or `Larman:1`. Only content found in the course material goes in.
Solutions are proposals, not the teacher's. Never commit the PDFs, their text or screenshots.

Diagrams are described as data and drawn by `diagramas.js`, which also writes their text version.

Add new lesson sections at the end of a topic: progress is stored by section index.
A test checks that lessons cite every syllabus page with content.

## Slides

The slides belong to the university, so they are not in the repository or on the site.
`herramientas/crear-laminas.py` packs your own PDFs into one `.dsfotos` file. Load it once per
device in Progreso: `laminas.js` keeps it in that browser (IndexedDB `ds_laminas`) and turns every
page citation into a link to its slide. They are never synced to the account.

Videos load from `youtube-nocookie.com`, and only after a click.

## Saving

`almacen.js` is the only file that reads or writes progress. All its keys start with `ds_`.
This site shares its origin with `ipo/`, so it must never touch an `ipo_*` key; only `theme` is shared.

With a Google account, `cuenta*.js` syncs to `users/{uid}/study/progress-ds`, with its local copy in
`ds_cuenta_datos_v1:{uid}`. The Firebase session is the same as in `ipo/`; the document is not.
`arranque.js` waits for the account before loading the page scripts listed as `data-ds`.

## Checks

    node --test ds/tests/*.cjs
    python3 -m http.server 8000     # http://localhost:8000/ds/
