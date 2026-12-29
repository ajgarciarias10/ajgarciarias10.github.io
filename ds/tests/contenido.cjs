'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), cargar = require('./cargar.cjs');
const { ctx, DS } = cargar(['preguntas-banco.js', 'cortas-datos.js', 'tarjetas-datos.js', 'rapidas-datos.js', 'patrones-datos.js']);
const cita = (tema, p, que) => assert.ok(DS.fuente(tema, p).existe, `${que}: la página ${p} no existe en ${tema}`);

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
