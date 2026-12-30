'use strict';
/* Decide qué está hecho en cada tema y qué toca hoy. No guarda nada propio. */
DS.academia = (() => {
  const META = { test: 24, cortas: 4, fallos: 5 };
  const leer = clave => DS.almacen.leer(clave), url = (p, t) => `${p}?tema=${encodeURIComponent(t)}`;
  function pasos(t) {
    const lista = [], respuestas = Object.values(leer('ds_tests_v1').respuestas).filter(r => r.t === t && r.ok).length;
    const cortas = Object.values(leer('ds_cortas_v1').respuestas).filter(r => r.t === t && r.nota >= 0.5).length;
    if (window.DS_LECCIONES?.[t]) {
      const l = leer('ds_lecciones_v1').temas[t], n = DS_LECCIONES[t].length;
      lista.push({ id: 'leccion', titulo: 'Estudiar la lección', href: url('leccion.html', t), hecho: (l?.paso || 0) >= n, avance: (l?.paso || 0) / n, detalle: (l?.paso || 0) >= n ? 'Lección terminada' : `${l?.paso || 0} de ${n} apartados` });
    }
    if (window.DS_TARJETAS?.[t]) {
      const c = DS.repaso.tarjetas([t]), v = c.filter(x => leer('ds_memoria_v1').tarjetas[x.id]).length;
      lista.push({ id: 'tarjetas', titulo: 'Memorizar las tarjetas', href: url('memorizar.html', t), hecho: v === c.length, avance: v / c.length, detalle: `${v} de ${c.length} tarjetas vistas` });
    }
    const metaTest = Math.min(META.test, DS_TEST.filter(q => q.t === t).length), metaCortas = Math.min(META.cortas, DS_CORTAS.filter(q => q.t === t).length);
    lista.push({ id: 'test', titulo: 'Hacer el test', href: url('test.html', t), hecho: respuestas >= metaTest, avance: respuestas / metaTest, detalle: `${Math.min(respuestas, metaTest)} de ${metaTest} preguntas distintas acertadas` },
      { id: 'cortas', titulo: 'Responder preguntas cortas', href: url('cortas.html', t), hecho: cortas >= metaCortas, avance: cortas / metaCortas, detalle: `${Math.min(cortas, metaCortas)} de ${metaCortas} con medio punto o más` });
    return lista.map(p => ({ ...p, tema: t, avance: p.hecho ? 1 : Math.min(1, p.avance) }));
  }
  function tema(t) {
    const lista = pasos(t), hechos = lista.filter(p => p.hecho).length;
    return { ...DS.tema(t), pasos: lista, hechos, superado: hechos === lista.length, avance: Math.round(lista.reduce((n, p) => n + p.avance, 0) / lista.length * 100), siguiente: lista.find(p => !p.hecho) || null };
  }
  function hoy() {
    const h = DS.hoy(), deHoy = at => at && DS.iso(new Date(at)) === h, lista = [];
    if (window.DS_TARJETAS) {
      const n = DS.repaso.estado(DS.IDS_TODOS).pendientes.length;
      if (n || leer('ds_memoria_v1').historial.some(s => s.tipo === 'hoy' && deHoy(s.at))) lista.push({ titulo: 'Repasar lo aprendido', detalle: n ? `${DS.plural(n, 'tarjeta toca', 'tarjetas tocan')} hoy` : 'Repasado', href: 'memorizar.html?modo=hoy', hecho: !n });
    }
    const paso = DS.IDS.map(tema).find(t => !t.superado)?.siguiente;
    if (paso) lista.push({ titulo: `${paso.titulo} · ${paso.tema}`, detalle: paso.detalle, href: paso.href, hecho: false });
    // Un caso práctico cuando ya se han estudiado sus temas.
    const casos = leer('ds_casos_v1').casos, leida = t => pasos(t).find(p => p.id === 'leccion')?.hecho;
    const caso = (window.DS_CASOS || []).find(c => casos[c.id] && !casos[c.id].hecho && casos[c.id].paso) || (window.DS_CASOS || []).find(c => !casos[c.id]?.hecho && c.temas.every(leida));
    if (caso) lista.push({ titulo: `Caso práctico: ${caso.titulo}`, detalle: caso.corto, href: `casos.html?id=${caso.id}`, hecho: false });
    const mal = Object.values(leer('ds_tests_v1').respuestas).filter(r => r.ok === false).length;
    if (mal >= META.fallos) lista.push({ titulo: 'Corregir preguntas falladas', detalle: `Tienes ${mal} pendientes`, href: 'test.html?fallos=1', hecho: false });
    const ex = leer('ds_examen_v1'), dias = DS.diasHasta(DS.EXAMEN);
    if (ex.actual) lista.unshift({ titulo: 'Seguir con el simulacro', detalle: 'Lo tienes a medias', href: 'examen.html', hecho: false });
    else if (!paso || dias <= 7) lista.push({ titulo: 'Hacer un simulacro', detalle: 'Con el formato y el tiempo del examen', href: 'examen.html', hecho: ex.historial.some(s => deHoy(s.at)) });
    return { lista, ahora: lista.find(x => !x.hecho) || null, dias };
  }
  return { META, pasos, tema, hoy };
})();
