# 01. Lecciones completas, láminas, casos prácticos, guías y vídeos

- **Rama de salida:** `main` (`d8ad380`)
- **Rama de trabajo:** `feature/ds-casos`
- **Ficheros en propiedad:** `ds/`, `docs/trabajo/ds-casos/tickets/01-lecciones-laminas-casos-y-guias.md`, `docs/BACKLOG.md`
- **No tocar:** `ipo/`, `firestore.rules`, `firebase.json`, `graphqldesk/`
- **Agente y modelo:** Claude, sin subagentes
- **Terminado cuando:** cada página con contenido del temario está citada en su lección (lo comprueba una prueba); las láminas se ven en la web sin estar en el repositorio; hay casos prácticos y guías paso a paso, y cada problema tiene la suya; los vídeos de la lista están enlazados; `node --test ds/tests/*.cjs` y las pruebas de `ipo/` y `tool/` pasan; comprobado en navegador a 1280 y 375 px, en claro y en oscuro, sin errores de consola.

## Contexto

Encargo del dueño del 30 de diciembre de 2026: completar `ds/`, enseñar las
láminas del temario, añadir casos prácticos, enlazar una lista de vídeos y
tener una guía para resolver cada ejercicio (detectar el patrón, pasar del
dominio a las clases de diseño, montar un MVC).

## Qué hacer

1. Apartados nuevos al final de cada lección, para no mover el progreso guardado.
2. Láminas: un archivo que se genera en local y se guarda en el navegador.
3. Guías paso a paso, detector de patrones y guía propia de cada problema.
4. Casos prácticos.
5. Vídeos en Patrones.

## Reglas que aplican

`AGENTS.md` 1–7. El repositorio es público y las diapositivas son de la
universidad: no se suben ni los PDF, ni su texto, ni capturas.

## Comentarios

### Decisiones

- Las láminas no se publican. Se empaquetan en local y se guardan en IndexedDB de cada navegador.
- Los apartados nuevos van al final, porque el progreso guarda posiciones. Una lección ya
  terminada vuelve a salir incompleta hasta leer lo nuevo.
- Los casos se guardan en `ds_casos_v1`, dentro del mismo documento de la cuenta. No cambian
  las reglas de Firestore.
- Los casos y el ejemplo del taller están escritos para esta web y lo dicen.
- La práctica 1.1 no entra en el paquete de láminas: contiene un código de activación.
- Los vídeos son externos. Se avisa de cuáles tratan patrones que el tema solo clasifica.

### Estado

14 apartados nuevos, 7 guías, detector con 19 finales, 33 problemas con sus seis pasos,
8 casos (46 decisiones) y 12 vídeos.

### Sin verificar

- El contenido de los vídeos: solo se han comprobado título, duración y que se pueden incrustar.
- Las guías, los casos y las soluciones no las ha revisado el profesor.
