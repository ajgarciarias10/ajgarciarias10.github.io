# 01. Convertir IPO en una academia

- **Rama de salida:** `main` (`1df0eca`)
- **Rama de trabajo:** `feature/ipo-academia`
- **Ficheros en propiedad:** `ipo/`, `docs/trabajo/ipo-academia/tickets/01-academia.md`
- **No tocar:** `firestore.rules`, `firebase.json`, los enunciados ya publicados (identifican el progreso guardado)
- **Terminado cuando:** la barra tiene cuatro apartados, cada tema se recorre por pasos, Memorizar guarda todas las sesiones, el progreso anterior cuenta y hay preguntas nuevas comprobadas en el PDF.

## Contexto

El dueño pidió una experiencia de estudio con menos apartados, que se guarden bien los resultados de Memorizar y una buena batería de preguntas.

## Comentarios

- Los datos nuevos van dentro de `ipo_memoria_v1`: una clave nueva se perdería si otro dispositivo tuviera abierta la versión anterior.
- La batería de una compañera sirvió para detectar qué faltaba. No publica las respuestas, así que cada pregunta se redactó de nuevo y se comprobó en IPO2627.pdf.
- Ampliación pedida por el dueño: 40 preguntas nuevas de test por tema (400), al menos 40 preguntas rápidas por tema, parejas para unir, «¿Cuál sobra?», más casos y series, y un «Repaso a fondo» que empieza por lo fallado y lo no visto.
