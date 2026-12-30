'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), cargar = require('./cargar.cjs');
const { ctx, DS } = cargar(['preguntas-banco.js', 'preguntas-extra.js', 'lecciones-datos.js', 'cortas-datos.js', 'tarjetas-datos.js', 'rapidas-datos.js', 'patrones-datos.js', 'diagramas.js', 'problemas-datos.js', 'problemas-vista.js', 'guias-datos.js', 'casos-datos.js', 'videos-datos.js']);
const cita = (tema, p, que) => assert.ok(DS.fuente(tema, p).existe, `${que}: la página ${p} no existe en ${tema}`);

const DE_LECCION = Object.entries(ctx.DS_LECCIONES).flatMap(([t, l]) => l.flatMap(a => (a.dibujos || []).map(([n, d]) => [`${t} ${n}`, d])));
const NUEVOS = [...ctx.DS_GUIAS.flatMap(g => g.pasos.filter(p => p.dibujo).map(p => [`guía ${g.id} ${p.dibujo[0]}`, p.dibujo[1]])), ...ctx.DS_CASOS.flatMap(c => [c.dado, ...c.pasos.map(p => p.dibujo)].filter(Boolean).map(d => [`caso ${c.id} ${d[0]}`, d[1]]))];

test('cada pregunta de test cita su página y tiene tres opciones distintas', () => {
  for (const q of ctx.DS_TEST) {
    assert.ok(DS.IDS_TODOS.includes(q.t), q.id); cita(q.t, q.p, q.id);
    assert.equal(q.o.length, 3, q.id); assert.equal(new Set(q.o.map(o => o.trim().toLowerCase())).size, 3, q.id);
    assert.ok(q.q.trim() && q.e.trim(), q.id);
  }
});
test('la correcta no se reconoce por ser la más larga', () => {
  const larga = ctx.DS_TEST.filter(q => q.o[0].length > Math.max(q.o[1].length, q.o[2].length)).length;
  assert.ok(larga / ctx.DS_TEST.length < 0.4, `${larga} de ${ctx.DS_TEST.length}`);
});
test('cada tema llega a 30 preguntas de test y 5 cortas, sin que la larga delate la correcta', () => {
  for (const t of DS.IDS) {
    const q = ctx.DS_TEST.filter(x => x.t === t), larga = q.filter(x => x.o[0].length > Math.max(x.o[1].length, x.o[2].length)).length;
    assert.ok(q.length >= 30, `${t}: ${q.length} de test`); assert.ok(larga / q.length < 0.45, `${t}: ${larga} de ${q.length}`);
    assert.equal(new Set(q.map(x => x.q)).size, q.length, t);
    assert.ok(ctx.DS_CORTAS.filter(x => x.t === t).length >= 5, t);
  }
});
test('los siete temas tienen lección: cada idea cita su página y cada apartado se comprueba', () => {
  assert.deepEqual(Object.keys(ctx.DS_LECCIONES).sort(), [...DS.IDS].sort());
  for (const t of DS.IDS) for (const a of ctx.DS_LECCIONES[t]) {
    const donde = `${t} · ${a.titulo}`;
    assert.ok(a.ideas.length >= 2 && a.ojo.length >= 1 && a.test.length >= 1, donde);
    for (const x of [...a.ideas, ...a.ojo]) { assert.equal(x.length, 3, donde); cita(t, x[2], donde); }
    if (a.tabla) { cita(t, a.tabla.p, donde); a.tabla.filas.forEach(f => assert.equal(f.length, a.tabla.cab.length, donde)); }
    for (const id of a.test) assert.equal(ctx.DS_TEST.find(q => q.id === id)?.t, t, `${donde}: ${id}`);
    for (const id of a.patrones || []) assert.ok(ctx.DS_PATRONES.some(p => p.id === id), `${donde}: ${id}`);
  }
});
test('las cortas citan página, tienen modelo y al menos tres ideas', () => {
  for (const q of ctx.DS_CORTAS) { cita(q.t, q.p, q.id); assert.ok(q.r.length > 80 && q.k.length >= 3, q.id); }
  assert.equal(ctx.DS_CORTAS.filter(q => q.real).length, 2);
});
test('los id no se repiten y se conservan los del banco de partida', () => {
  const ids = [...ctx.DS_TEST, ...ctx.DS_CORTAS].map(q => q.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const [pre, n] of [['t11', 15], ['t12', 22], ['t21', 38], ['t22', 15], ['t31', 14], ['t32', 14], ['t41', 15], ['pr', 6], ['c', 24]])
    for (let i = 1; i <= n; i++) assert.ok(ids.includes(`${pre}-${String(i).padStart(2, '0')}`), `${pre}-${i}`);
});
test('no entran las cuatro preguntas de ejemplo de 2026', () => {
  const texto = JSON.stringify([ctx.DS_TEST, ctx.DS_CORTAS]);
  for (const f of ['Un antipatrón es:', 'objetos persistentes', 'un DAO/DTO', 'disponemos de la especificación']) assert.ok(!texto.includes(f), f);
});
test('cada tema tiene 12 tarjetas y 20 verdadero o falso, con página y sin repetir', () => {
  for (const t of DS.IDS_TODOS) {
    const c = ctx.DS_TARJETAS[t], { vf, huecos } = ctx.DS_RAPIDAS[t];
    assert.ok(c.length >= 12, `${t}: ${c.length} tarjetas`); assert.ok(vf.length >= 20, `${t}: ${vf.length} V/F`); assert.ok(huecos.length >= 5, t);
    for (const lista of [c, vf, huecos]) assert.equal(new Set(lista.map(x => x[0])).size, lista.length, t);
    c.forEach(([q, , p]) => cita(t, p, q)); huecos.forEach(([q, o, p]) => { cita(t, p, q); assert.ok(q.includes('___') && new Set(o).size === 3, q); });
    vf.forEach(([q, v, e, p]) => { cita(t, p, q); assert.equal(typeof v, 'boolean'); assert.ok(e, q); });
    const v = vf.filter(x => x[1]).length / vf.length; assert.ok(v > 0.3 && v < 0.7, `${t}: ${v} verdaderas`);
  }
});
test('patrones: 9 GRASP, 6 GoF y el resto del catálogo hasta 23', () => {
  const de = f => ctx.DS_PATRONES.filter(p => p.familia === f).length;
  assert.equal(de('GRASP'), 9); assert.equal(de('GoF'), 6);
  // Factoría del tema es una clase que crea; en el catálogo están Factoría abstracta y Método de fabricación.
  assert.equal(ctx.DS_OTROS_GOF.length + 6 - 1, 23);
  for (const p of ctx.DS_PATRONES) { for (const k of ['problema', 'solucion', 'no', 'confunde', 'justifica', 'pie']) assert.ok(p[k], `${p.id} sin ${k}`); p.p.forEach(x => cita('T2.1', x, p.id)); }
  ctx.DS_OTROS_GOF.forEach(p => cita('T2.1', p[3], p[0]));
  for (const s of ctx.DS_SITUACIONES) { cita('T2.1', s.p, s.id); assert.equal(new Set(s.o).size, 3, s.id); }
  assert.equal(new Set(ctx.DS_SITUACIONES.map(s => s.id)).size, ctx.DS_SITUACIONES.length);
});
test('problemas: los tres exámenes y los ejercicios, con pistas, solución y criterios que suman', () => {
  const P = ctx.DS_PROBLEMAS, de = new Map(P.map(p => [p.id, p])); assert.equal(de.size, P.length);
  assert.deepEqual([...ctx.DS_ENUNCIADOS.map(e => e.id)], ['e2024', 'e2025', 'e2026']);
  for (const e of ctx.DS_ENUNCIADOS) { assert.deepEqual([...e.simulacro.map(id => de.get(id).puntos)], [2, 2, 1], e.id); assert.ok(e.simulacro.every(id => !de.get(id).fuera && de.get(id).enunciado === e.id)); }
  assert.ok(de.get('x26-3').fuera && de.get('x26-3').puntos === 0, 'la base de datos no cuenta');
  for (const p of P.filter(x => !x.fuera)) {
    assert.ok(p.pistas.length >= 2 && p.criterios.length >= 3 && p.solucion.decisiones.length >= 3, p.id);
    assert.ok(Math.abs(p.criterios.reduce((n, c) => n + c[0], 0) - p.puntos) < 1e-9, `${p.id}: los criterios no suman`);
    if (p.t) cita(p.t, p.p, p.id); assert.ok(p.apoyo.length, p.id); p.apoyo.forEach(x => cita('', x, p.id));
    assert.match(DS.solucion(p), /Solución propuesta/);
  }
});
test('todos los diagramas se dibujan, con descripción y sin relaciones rotas', () => {
  const D = [...ctx.DS_PATRONES.map(p => [p.id, p.dibujo]), ...DE_LECCION, ...NUEVOS, ...ctx.DS_ENUNCIADOS.flatMap(e => e.dibujos), ...ctx.DS_PROBLEMAS.flatMap(p => [...(p.dado || []), ...(p.solucion?.dibujos || [])])];
  assert.ok(D.length > 50);
  for (const [n, d] of D) {
    if (d.clases) for (const [a, b] of d.rel) assert.ok(d.clases[a] && b.split('+').every(x => d.clases[x]), `${n}: ${a}-${b}`);
    if (d.objetos) { const o = new Set(d.objetos.map(x => x[0])); let abiertas = 0; for (const m of d.mensajes) { if (['loop', 'alt', 'opt'].includes(m[0])) abiertas++; else if (m[0] === 'fin') abiertas--; else if (!['else', 'nota'].includes(m[0])) assert.ok(o.has(m[0]) && o.has(m[1]), `${n}: ${m}`); } assert.equal(abiertas, 0, n); }
    const { svg, texto } = DS.dibujo.pintar(d); assert.doesNotMatch(svg, /NaN|undefined/, n); assert.ok(texto.length > 30, n);
  }
});
test('en los diagramas de clases nada se pisa: ni cajas entre sí, ni líneas sobre cajas o sobre otras líneas', () => {
  const D = [...ctx.DS_PATRONES.map(p => [p.id, p.dibujo]), ...DE_LECCION, ...NUEVOS, ...ctx.DS_ENUNCIADOS.flatMap(e => e.dibujos.map(d => [`${e.id} ${d[0]}`, d[1]])), ...ctx.DS_PROBLEMAS.flatMap(p => [...(p.dado || []), ...(p.solucion?.dibujos || [])].map(d => [`${p.id} ${d[0]}`, d[1]]))].filter(x => x[1].clases);
  const mal = [];
  for (const [n, d] of D) {
    const { caja, lineas } = DS.dibujo.pintar(d), C = Object.entries(caja), seg = [];
    C.forEach(([i, a], k) => { for (const [j, b] of C.slice(k + 1)) if (a.x < b.x + b.w + 4 && b.x < a.x + a.w + 4 && a.y < b.y + b.h + 4 && b.y < a.y + a.h + 4) mal.push(`${n}: ${i} pisa ${j}`); });
    for (const l of lineas) l.p.slice(1).forEach((q, k) => {
      const o = l.p[k], x0 = Math.min(o[0], q[0]), x1 = Math.max(o[0], q[0]), y0 = Math.min(o[1], q[1]), y1 = Math.max(o[1], q[1]);
      for (const [i, c] of C) if (Array.from({ length: 99 }, (_, n) => [o[0] + (q[0] - o[0]) * (n + 1) / 100, o[1] + (q[1] - o[1]) * (n + 1) / 100]).some(([x, y]) => x > c.x + 1 && x < c.x + c.w - 1 && y > c.y + 1 && y < c.y + c.h - 1)) mal.push(`${n}: ${l.de}-${l.a} cruza ${i}`);
      seg.push({ l, x0, x1, y0, y1 });
    });
    for (const l of lineas) for (const [q, id] of [[l.p[0], l.de], [l.p.at(-1), l.a]]) if (id) { const c = caja[id]; if (q[0] < c.x - 1 || q[0] > c.x + c.w + 1 || q[1] < c.y - 1 || q[1] > c.y + c.h + 1) mal.push(`${n}: ${l.de}-${l.a} no toca ${id}`); }
    seg.forEach((a, k) => { for (const b of seg.slice(k + 1)) { if (a.l === b.l || (['her', 'real'].includes(a.l.tipo) && a.l.a === b.l.a)) continue; const v = a.x0 === a.x1 && b.x0 === b.x1 && Math.abs(a.x0 - b.x0) < 5 && Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) > 3, h = a.y0 === a.y1 && b.y0 === b.y1 && Math.abs(a.y0 - b.y0) < 5 && Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > 3; if (v || h) mal.push(`${n}: ${a.l.de}-${a.l.a} sobre ${b.l.de}-${b.l.a}`); } });
  }
  assert.deepEqual([...new Set(mal)], []);
});

/* Páginas sin contenido propio que citar: portada, índice, objetivos, bibliografía, títulos de sección y ejercicios (están en Problemas). */
const SIN_CONTENIDO = { 'T1.1': [1, 2, 3, 4, 5, 6, 7, 8, 16, 25, 31, 32], 'T1.2': [1, 2, 3, 4, 5, 6, 7, 41, 51, 71, 74], 'T2.1': [1, 2, 3, 4, 5, 6, 7, 17, 57, 96, 100, 104, 108], 'T2.2': [1, 2, 3, 4, 5, 6, 7, 16, 43, 61, 65, 66, 68, 70, 71, 73, 74], 'T3.1': [1, 2, 3, 4, 5, 6, 7, 10, 19, 34, 39, 42], 'T3.2': [1, 2, 3, 4, 5, 6, 7, 11, 23, 32, 38, 41, 43], 'T4.1': [1, 2, 3, 4, 5, 6, 9, 24, 35, 37, 56] };
test('la lección cita cada página del temario que tiene contenido', () => {
  for (const t of DS.TEMAS) {
    const citas = new Set(ctx.DS_LECCIONES[t.id].flatMap(a => [...a.ideas, ...a.ojo, ...(a.codigo || []), ...(a.tabla ? [[0, 0, a.tabla.p]] : [])].map(x => x[2])));
    const ejercicios = new Set(ctx.DS_PROBLEMAS.filter(p => p.t === t.id).map(p => p.p));
    const faltan = Array.from({ length: t.paginas }, (_, i) => i + 1).filter(n => !citas.has(n) && !ejercicios.has(n) && !SIN_CONTENIDO[t.id].includes(n));
    assert.deepEqual(faltan, [], t.id);
  }
});
test('guías: seis pasos completos y cada problema con la suya', () => {
  const ids = new Map(ctx.DS_GUIAS.map(g => [g.id, g]));
  for (const g of ctx.DS_GUIAS) { assert.equal(g.pasos.length, 6, g.id); assert.ok(g.error && g.corto, g.id); for (const p of g.pasos) { for (const k of ['t', 'haz', 'escribe', 'ejemplo']) assert.ok(p[k], `${g.id} ${p.t}: ${k}`); assert.ok(p.mira.length && p.p.length); p.p.forEach(x => cita('', x, `${g.id} ${p.t}`)); } }
  const P = ctx.DS_PROBLEMAS.filter(p => !p.fuera); assert.deepEqual([...Object.keys(ctx.DS_PASOS)].sort(), [...P.map(p => p.id)].sort());
  for (const [id, [g, pasos]] of Object.entries(ctx.DS_PASOS)) { assert.ok(ids.has(g), id); assert.equal(pasos.length, 6, id); assert.ok(pasos.every(x => x.length > 5), id); }
});
test('detector: todas las respuestas llevan a un final y se llega a todos los patrones del tema', () => {
  const D = ctx.DS_DETECTOR, F = ctx.DS_FINALES, vistos = new Set(), finales = new Set();
  const ir = (n, camino) => { assert.ok(!camino.includes(n), `ciclo en ${n}`); assert.ok(D[n], n); vistos.add(n); cita('', D[n].p, n); for (const [, a] of D[n].o) if (a.startsWith('f:')) { assert.ok(F[a.slice(2)], a); finales.add(a.slice(2)); } else ir(a, [...camino, n]); };
  ir('inicio', []);
  assert.deepEqual([...vistos].sort(), Object.keys(D).sort()); assert.deepEqual([...finales].sort(), Object.keys(F).sort());
  const patrones = new Set(Object.values(F).map(f => f.patron)); for (const p of ctx.DS_PATRONES) assert.ok(patrones.has(p.id), p.id);
  for (const f of Object.values(F)) { cita('', f.p, f.nombre); assert.ok(f.por && f.di && f.ojo, f.nombre); }
});
test('casos: cada opción explica su porqué y la correcta no se delata', () => {
  assert.equal(ctx.DS_CASOS.length, 8); const pos = [0, 0, 0]; let larga = 0, n = 0;
  for (const c of ctx.DS_CASOS) {
    assert.ok(c.pasos.length >= 5 && c.cierre.claves.length >= 3 && c.cierre.modelo.length > 100, c.id); assert.ok(c.temas.every(t => DS.IDS.includes(t)), c.id);
    for (const p of c.pasos) { cita('', p.p, c.id); assert.equal(p.o.length, 3); assert.equal(new Set(p.o.map(o => o[0])).size, 3, p.q); assert.ok(p.o.every(o => o[1].length > 10), p.q); n++; const k = p.ok || 0; pos[k]++; if (p.o.every((o, i) => i === k || o[0].length < p.o[k][0].length)) larga++; }
  }
  assert.ok(larga / n < 0.4, `${larga} de ${n}`);
  for (const t of DS.IDS) assert.ok(ctx.DS_CASOS.some(c => c.temas.includes(t)), t);
});
test('vídeos: id válidos y fichas que existen', () => {
  assert.equal(ctx.DS_VIDEOS.length, 12);
  for (const [id, titulo, dura, fichas] of ctx.DS_VIDEOS) { assert.match(id, /^[\w-]{11}$/); assert.ok(titulo); assert.match(dura, /^\d+:\d\d$/); fichas.forEach(f => assert.ok(ctx.DS_PATRONES.some(p => p.id === f), f)); }
});
