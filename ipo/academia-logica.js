'use strict';
/* La academia, sin DOM: lee lo que ya guardan lecciones, Memorizar, tests, cortas y problemas,
   y decide qué está hecho y qué toca ahora. No guarda nada propio. */
window.IPOAcademia = (() => {
  const M = window.IPOMemoria;
  const TEMAS = Object.keys(TEMAS_CURSO).map(Number);
  const TIPO_PROBLEMA = { 4: 'tareas', 6: 'fallos', 9: 'recorrido' };
  const META = { practica: 70, test: 30, cortas: 4, problemas: 2, fallos: 5, testHoy: 10 };
  const leer = clave => { try { return JSON.parse((window.IPOStorage || localStorage).getItem(clave) || 'null') || {}; } catch (_) { return {}; } };
  const dia = at => fechaISO(new Date(at));
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  function cargar() {
    const test = leer('ipo_tests_v1'), cortas = leer('ipo_cortas_v1'), examen = leer('ipo_examen_v1');
    return {
      respuestas: Object.values(test.answers || {}), tests: test.history || [],
      cortas: Object.values(cortas.answers || {}), problemas: examen.problemas || {}, simulacros: examen.historial || []
    };
  }
  /* Los pasos de un tema, en orden. Cada uno dice si está hecho y cuánto falta. */
  function pasos(t, d = cargar()) {
    const conceptos = M.conceptos([t]), vistos = conceptos.filter(c => M.data.cards[c.id]).length;
    const leccion = M.data.lecciones[t], practica = M.data.practicas[t]?.mejor;
    const acertadas = d.respuestas.filter(r => String(r.tema) === String(t) && r.correct).length;
    const cortas = d.cortas.filter(r => String(r.tema) === String(t) && r.nota >= 0.5).length;
    const lista = [
      { id: 'aprender', titulo: 'Aprender los conceptos', href: `leccion.html?tema=${t}`, hecho: Boolean(leccion?.hecha) || vistos === conceptos.length,
        avance: vistos / conceptos.length, detalle: `${vistos} de ${conceptos.length} conceptos` },
      { id: 'practicar', titulo: 'Practicar', href: `memorizar.html?tema=${t}&empezar=practica`, hecho: practica >= META.practica,
        avance: (practica || 0) / META.practica, detalle: practica === undefined ? `Actividades cortas. Se supera con un ${META.practica} %` : `Mejor resultado: ${practica} %. Se supera con un ${META.practica} %` },
      { id: 'test', titulo: 'Hacer el test', href: TEMAS_CURSO[t].pagina, hecho: acertadas >= META.test,
        avance: acertadas / META.test, detalle: acertadas >= META.test ? `${acertadas} preguntas acertadas` : `${acertadas} acertadas de las ${META.test} que hacen falta` },
      { id: 'cortas', titulo: 'Responder preguntas cortas', href: `cortas.html?tema=${t}`, hecho: cortas >= META.cortas,
        avance: cortas / META.cortas, detalle: cortas >= META.cortas ? `${cortas} respondidas` : `${cortas} de ${META.cortas} respondidas, al menos a medias` }
    ];
    if (TIPO_PROBLEMA[t]) {
      const n = PROBLEMAS.filter(p => p.tipo === TIPO_PROBLEMA[t] && d.problemas[p.id]?.nota >= 5).length;
      lista.push({ id: 'problemas', titulo: 'Resolver problemas', href: `problemas.html?tipo=${TIPO_PROBLEMA[t]}`, hecho: n >= META.problemas,
        avance: n / META.problemas, detalle: `${Math.min(n, META.problemas)} de ${META.problemas} con un 5 o más` });
    }
    return lista.map(p => ({ ...p, tema: t, avance: p.hecho ? 1 : Math.min(1, p.avance) }));
  }
  function tema(t, d = cargar()) {
    const lista = pasos(t, d), hechos = lista.filter(p => p.hecho).length, e = M.estado([t]);
    return { tema: t, ...TEMAS_CURSO[t], pasos: lista, hechos, superado: hechos === lista.length,
      avance: Math.round(lista.reduce((n, p) => n + p.avance, 0) / lista.length * 100),
      afianzados: e.dominadas, conceptos: e.todas.length, siguiente: lista.find(p => !p.hecho) || null };
  }
  /* Sin tema: el último empezado que siga abierto y, si no hay, el primero sin superar. */
  function siguiente(t = null, d = cargar()) {
    const conTema = p => p && { ...p, titulo: `${p.titulo} · Tema ${p.tema}` };
    if (t) { const p = tema(t, d).siguiente; if (p) return p; }
    const abiertos = TEMAS.map(x => tema(x, d)).filter(x => !x.superado);
    const reciente = (lista, x) => lista.reduce((n, r) => String(r.tema) === String(x.tema) ? Math.max(n, r.at || 0) : n, 0);
    const ultimo = x => Math.max(M.data.lecciones[x.tema]?.at || 0, M.data.practicas[x.tema]?.at || 0, reciente(d.respuestas, x), reciente(d.cortas, x));
    const elegido = [...abiertos].sort((a, b) => ultimo(b) - ultimo(a))[0];
    return conTema(elegido?.siguiente) || null;
  }
  /* La clase de hoy: repasar, avanzar un paso y corregir fallos. */
  function hoy(d = cargar()) {
    const h = M.hoyISO(), pendientes = M.estado(TEMAS).pendientes.length;
    const deHoy = M.data.historial.filter(s => dia(s.at) === h);
    const lista = [];
    if (pendientes || deHoy.some(s => s.tipo === 'hoy')) lista.push({ id: 'repaso', titulo: 'Repasar lo aprendido', hecho: !pendientes,
      detalle: pendientes ? `${plural(pendientes, 'concepto que toca', 'conceptos que tocan')} hoy, antes de que se ${pendientes === 1 ? 'olvide' : 'olviden'}` : 'Repasado', href: 'memorizar.html?empezar=hoy' });
    const avanzado = deHoy.some(s => s.tipo !== 'hoy' && s.completa) || Object.values(M.data.lecciones).some(l => l.hecha && dia(l.at) === h) ||
      d.tests.some(x => x.fecha === h && x.completado) || d.cortas.filter(r => dia(r.at) === h).length >= META.cortas || Object.values(d.problemas).some(p => p.at && dia(p.at) === h);
    const paso = siguiente(null, d);
    if (paso) lista.push({ id: 'paso', titulo: avanzado ? 'Avanzar en el curso' : paso.titulo, detalle: avanzado ? 'Hoy ya has completado un paso' : paso.detalle, href: paso.href, hecho: avanzado });
    else lista.push({ id: 'paso', titulo: 'Hacer un simulacro', detalle: 'Has completado los diez temas', href: 'examen.html', hecho: d.simulacros.some(s => dia(s.at) === h) });
    const fallos = d.respuestas.filter(r => !r.correct).length;
    if (fallos >= META.fallos) lista.push({ id: 'fallos', titulo: 'Corregir preguntas falladas', detalle: `Tienes ${fallos} pendientes de los tests`, href: 'generador.html?fallos=1',
      hecho: d.respuestas.filter(r => r.correct && r.at && dia(r.at) === h).length >= META.testHoy });
    return { lista, ahora: lista.find(x => !x.hecho) || null, paso };
  }
  function actividad(d = cargar()) {
    const dias = new Set([...M.data.historial.map(s => s.at), ...Object.values(M.data.lecciones).map(l => l.at), ...d.respuestas.map(r => r.at), ...d.tests.map(x => x.timestamp),
      ...d.cortas.map(r => r.at), ...Object.values(d.problemas).map(p => p.at), ...d.simulacros.map(s => s.at)].filter(Boolean).map(dia));
    const cursor = desdeISO(M.hoyISO());
    if (!dias.has(fechaISO(cursor))) cursor.setDate(cursor.getDate() - 1);
    let racha = 0;
    while (dias.has(fechaISO(cursor))) { racha++; cursor.setDate(cursor.getDate() - 1); }
    return { dias, racha };
  }
  return { TEMAS, META, cargar, pasos, tema, siguiente, hoy, actividad };
})();
