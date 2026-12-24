# 01. Verdadero o falso de examen y lecciones a fondo

- **Rama de salida:** `main` (`059cb42`)
- **Rama de trabajo:** `feature/ipo-examen-vf`
- **Ficheros en propiedad:** `ipo/`, `docs/trabajo/ipo-examen-vf/tickets/01-vf-y-lecciones-a-fondo.md`
- **No tocar:** `firestore.rules`, `firebase.json`, los enunciados de test ya publicados (identifican el progreso guardado)
- **Terminado cuando:** las V/F tienen el nivel del examen, hay un simulacro que penaliza los fallos y cada lección recorre todas las páginas de su tema.

## Contexto

El dueño pidió preguntas de verdadero o falso tan difíciles como las del examen y lecciones mucho más completas.

## Comentarios

- Las V/F fáciles se sustituyen por 420 nuevas (42 por tema, entre el 43 y el 52 % verdaderas). Están redactadas de nuevo a partir de IPO2627.pdf, sin copiar el examen.
- El simulacro son 20 afirmaciones seguidas: un fallo quita un acierto y se puede dejar en blanco. La escala sobre 10 es nuestra.
- La lección pasa a ir por apartados. Una lección ya terminada sigue contando; una a medias empieza de nuevo, porque los pasos ya no son los mismos. Lo aprendido de cada concepto se conserva.
- El dueño avisó de una pregunta corta fuera del temario (contraste mínimo de WCAG AA). Se retiran esa y la de los principios POUR sin mover los ids del resto, las preguntas de test sin página dejan de salir también al corregir fallos y se limpia la guía de estudio.
