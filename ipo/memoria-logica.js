'use strict';
/* Repetición espaciada, sin DOM. Cada concepto sube de caja al recordarlo y tarda más
   en volver; si se olvida, vuelve hoy mismo. */
window.IPOMemoria = (() => {
  const KEY = 'ipo_memoria_v1', INTERVALOS = [0, 1, 3, 7, 14, 30], NUEVAS_POR_DIA = 8, DOMINADA = 4;
  const store = () => window.IPOStorage || localStorage;
  let data, storageOK = true;
  try { data = JSON.parse(store().getItem(KEY) || 'null'); } catch (_) { data = null; }
  if (!data || data.version !== 1 || !data.cards) data = { version: 1, cards: {} };
  data.historial ||= []; // sesiones, de la más reciente a la más antigua
  data.lecciones ||= {}; // tema → { paso, bien, hecha, at }
  data.sesion ??= null;  // sesión a medias, para seguir donde se dejó
  data.rapidas ||= {}; // última respuesta a cada pregunta rápida: 1 acierto, 0 fallo
  /* tema → { mejor, at }: mejor porcentaje al practicarlo. La primera vez se calcula con las
     preguntas rápidas ya respondidas (al menos 8 del tema), para no perder lo practicado antes. */
  if (!data.practicas) {
    data.practicas = {};
    const porTema = {};
    for (const [id, ok] of Object.entries(data.rapidas)) (porTema[id.split('|')[1]] ||= []).push(ok);
    for (const [t, r] of Object.entries(porTema)) if (r.length >= 8) data.practicas[t] = { mejor: Math.round(r.filter(Boolean).length / r.length * 100), at: 0 };
  }
  const save = () => {
    try { store().setItem(KEY, JSON.stringify(data)); storageOK = true; } catch (_) { storageOK = false; }
  };
  const mas = (dias, hoy) => { const d = desdeISO(hoy); d.setDate(d.getDate() + dias); return fechaISO(d); };
  const hoyISO = () => fechaISO(new Date());
  const conceptos = temas => temas.flatMap(t => ACTIVIDADES[t].conceptos.map(([termino, def, pagina, alias = []]) =>
    ({ id: `${t}|${termino}`, tema: String(t), termino, def, pagina, alias, tarjeta: TARJETAS[`${t}|${termino}`] })));
  /* Qué pasaría con cada nota (0 no la sabía, 1 dudé, 2 la sabía). */
  function siguiente(card, nota, hoy) {
    const box = card?.box ?? 0;
    if (nota === 0) return { box: 0, due: hoy };
    if (nota === 1) return { box: Math.max(1, box - 1), due: mas(1, hoy) };
    // Repetir antes de tiempo no la hace más sólida: solo sube si tocaba.
    if (card && card.due > hoy) return { box, due: card.due };
    const next = Math.min(box + 1, INTERVALOS.length - 1);
    return { box: next, due: mas(INTERVALOS[next], hoy) };
  }
  function puntuar(id, nota, hoy = hoyISO()) {
    const card = data.cards[id];
    data.cards[id] = { first: card?.first || hoy, ...siguiente(card, nota, hoy) };
    save();
  }
  /* Lo aprendido en una lección entra en el repaso: mañana si se acertó, hoy si no. */
  function aprender(id, ok) { if (!ok) puntuar(id, 0); else if (!data.cards[id]) puntuar(id, 1); }
  function leccion(tema, cambios) { data.lecciones[tema] = { paso: 0, bien: 0, hecha: false, ...data.lecciones[tema], ...cambios, at: Date.now() }; save(); }
  function guardarSesion(sesion) { data.sesion = sesion; save(); }
  function registrar({ tipo, tema, aciertos, intentos, completa = true }) {
    data.sesion = null;
    if (intentos) {
      data.historial.unshift({ at: Date.now(), tipo, tema: String(tema), aciertos, intentos, completa });
      data.historial = data.historial.slice(0, 200);
      if (completa && tipo === 'practica') {
        const mejor = Math.round(aciertos / intentos * 100);
        data.practicas[tema] = { mejor: Math.max(mejor, data.practicas[tema]?.mejor || 0), at: Date.now() };
      }
    }
    save();
  }
  function estado(temas, hoy = hoyISO()) {
    const todas = conceptos(temas);
    const pendientes = todas.filter(c => data.cards[c.id]?.due <= hoy)
      .sort((a, b) => data.cards[a.id].due.localeCompare(data.cards[b.id].due));
    const vistasHoy = Object.values(data.cards).filter(c => c.first === hoy).length;
    const sinVer = todas.filter(c => !data.cards[c.id]);
    const futuras = todas.map(c => data.cards[c.id]?.due).filter(d => d > hoy).sort();
    return { todas, pendientes, sinVer, nuevas: sinVer.slice(0, Math.max(0, NUEVAS_POR_DIA - vistasHoy)),
      dominadas: todas.filter(c => data.cards[c.id]?.box >= DOMINADA).length, proxima: futuras[0] || null };
  }
  const TIPOS_RAPIDOS = {
    vf: (t, [texto, verdad, porque, pagina]) => ({ texto, opciones: ['Verdadero', 'Falso'], correcta: verdad ? 0 : 1, porque, pagina }),
    intruso: (t, [texto, opciones, porque, pagina]) => ({ texto, opciones, correcta: 0, porque, pagina }),
    huecos: (t, [texto, opciones, pagina]) => ({ texto, opciones, correcta: 0, porque: texto.replace('___', opciones[0]), pagina })
  };
  const porRepasar = (lista, azar = Math.random) => lista.map(q => [({ 0: 0, 1: 2 })[data.rapidas[q.id]] ?? 1, azar(), q])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
  /* Parejas, casos y series de un tipo, con el mismo orden de repaso que las preguntas. */
  const actividades = (tipo, temas) => porRepasar(temas.flatMap(t => (ACTIVIDADES[t][tipo] || []).map(a => ({ ...a, tema: t, id: `${tipo}|${t}|${a.titulo}` }))));
  /* Cuánto de la batería de un tema está acertado en su último intento. */
  function bateria(t) {
    const ids = [...Object.keys(TIPOS_RAPIDOS).flatMap(tipo => PREGUNTAS_RAPIDAS[t][tipo].map(p => `${tipo}|${t}|${p[0]}`)),
      ...['relacionar', 'clasificar', 'ordenar'].flatMap(tipo => (ACTIVIDADES[t][tipo] || []).map(a => `${tipo}|${t}|${a.titulo}`))];
    return { total: ids.length, bien: ids.filter(id => data.rapidas[id] === 1).length, mal: ids.filter(id => data.rapidas[id] === 0).length };
  }
  /* Preguntas de un tipo: primero las falladas, luego las no vistas y al final las acertadas. */
  function rapidas(tipo, temas, azar = Math.random) {
    return porRepasar(temas.flatMap(t => PREGUNTAS_RAPIDAS[t][tipo].map(p => ({ id: `${tipo}|${t}|${p[0]}`, tema: t, ...TIPOS_RAPIDOS[tipo](t, p) }))), azar);
  }
  function responder(id, ok) { data.rapidas[id] = ok ? 1 : 0; save(); }
  const normalizar = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9:.,]+/g, ' ').trim().replace(/^(el|la|los|las|un|una) /, '');
  const coincide = (texto, c) => Boolean(normalizar(texto)) && [c.termino, ...c.alias].some(t => normalizar(t) === normalizar(texto));
  return { data, aprender, leccion, guardarSesion, registrar, conceptos, siguiente, puntuar, estado, rapidas, actividades, bateria, porRepasar, responder, coincide, hoyISO, get storageOK() { return storageOK; } };
})();
