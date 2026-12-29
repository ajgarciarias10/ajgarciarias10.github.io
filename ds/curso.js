'use strict';
/* El curso: temas, fuentes y número de páginas de cada PDF. Todo el contenido cita una de estas páginas. */
window.DS = window.DS || {};
DS.EXAMEN = '2027-01-15';
DS.PRACTICAS = 'Prácticas';
DS.TEMAS = [
  { id: 'T1.1', titulo: 'Fundamentos de diseño de software', paginas: 32 },
  { id: 'T1.2', titulo: 'Del análisis al diseño', paginas: 76 },
  { id: 'T2.1', titulo: 'Patrones de diseño', paginas: 108 },
  { id: 'T2.2', titulo: 'Diseño de objetos', paginas: 74 },
  { id: 'T3.1', titulo: 'Arquitectura del software', paginas: 44 },
  { id: 'T3.2', titulo: 'Estilos y patrones arquitectónicos: MVC', paginas: 43 },
  { id: 'T4.1', titulo: 'Desarrollo guiado por pruebas (TDD)', paginas: 57 }
];
/* Fuentes que no son un tema: [nombre legible, páginas]. */
DS.FUENTES = {
  Larman: ['Tabla GRASP de Larman', 1],
  'P1.1': ['Práctica 1.1', 46], 'P1.2': ['Práctica 1.2', 19], 'P2.1': ['Práctica 2.1', 28],
  'P2.2-3': ['Práctica 2.2-3', 18], 'P2.5': ['Práctica 2.5', 20], 'P4.1': ['Práctica 4.1', 16], 'P4.2': ['Práctica 4.2', 10],
  EX2024: ['Examen de enero de 2024', 1], EX2025: ['Examen de enero de 2025', 1], EX2026: ['Examen de enero de 2026', 4]
};
for (const t of DS.TEMAS) DS.FUENTES[t.id] = [t.id, t.paginas];
DS.IDS = DS.TEMAS.map(t => t.id);
DS.IDS_TODOS = [...DS.IDS, DS.PRACTICAS];
DS.tema = id => id === DS.PRACTICAS ? { id, titulo: 'Interfaz, paquetes e interacción' } : DS.TEMAS.find(t => t.id === id);
/* Una página es un número (del propio tema) o «fuente:número», por ejemplo «P2.5:9». */
DS.fuente = (tema, p) => {
  const [doc, n] = typeof p === 'number' ? [tema, p] : [p.slice(0, p.lastIndexOf(':')), Number(p.slice(p.lastIndexOf(':') + 1))];
  const f = DS.FUENTES[doc];
  return { doc, n, existe: Boolean(f) && Number.isInteger(n) && n >= 1 && n <= f[1], texto: `${f ? f[0] : doc}, p. ${n}` };
};
DS.cita = (tema, p) => DS.fuente(tema, p).texto;
