'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), cargar = require('./cargar.cjs');
const { ctx, DS } = cargar(['preguntas-banco.js', 'cortas-datos.js']);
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
