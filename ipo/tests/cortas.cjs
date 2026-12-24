const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
function load(store = new Map()) {
  const context = vm.createContext({ Date, Math, JSON, Set, Event, Map,
    localStorage: { getItem: k => store.get(k) || null, setItem: (k, v) => store.set(k, v) } });
  context.window = context;
  for (const f of ['preguntas-cortas.js', 'cortas-logica.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), context);
  return { C: context.window.IPOCortas, banco: vm.runInContext('BANCO_CORTAS', context), store };
}
test('cada tema tiene preguntas cortas con ideas clave y la respuesta modelo las cumple', () => {
  const { C, banco } = load();
  assert.equal(new Set(banco.map(q => q.id)).size, banco.length);
  for (let t = 1; t <= 10; t++) assert.ok(banco.filter(q => q.tema === String(t)).length >= 7, `tema ${t}`);
  for (const q of banco) {
    assert.ok(q.enunciado && q.respuesta && q.claves.length >= 2, q.id);
    assert.ok(C.evaluar(q.respuesta, q.claves).ratio >= 0.99, q.id);
  }
});
test('evaluar ignora tildes y mayúsculas y sugiere nota', () => {
  const { C, banco } = load();
  const q = banco[0];
  assert.equal(C.evaluar('LA INTERFAZ ES EL CONTACTO; INTERACCIÓN = INTERCAMBIO entre PERSONA y ORDENADOR', q.claves).sugerida, 1);
  assert.equal(C.evaluar('no lo sé', q.claves).sugerida, 0);
  assert.equal(C.evaluar('   ', q.claves).sugerida, null);
  assert.equal(C.evaluar('es un contacto e intercambio', q.claves).sugerida, 0.5);
});
test('las rondas se pueden repetir y las preguntas acertadas vuelven a salir', () => {
  const { C, banco, store } = load();
  const pool = banco.filter(q => q.tema === '1');
  const s = C.nuevaRonda(pool, { cantidad: 5, tema: '1' });
  assert.equal(s.ids.length, 5);
  const primera = [...s.ids];
  s.ids.forEach(id => { s.index = s.notas.length; C.puntuar(pool.find(q => q.id === id), 'x', 1); });
  assert.equal(C.data.session.terminada, true);
  assert.equal(C.data.history.length, 1);
  assert.equal(C.data.history[0].nota, 10);
  // Repetir la misma ronda
  const r = C.repetirRonda(pool);
  assert.deepEqual([...r.ids].sort(), [...primera].sort());
  assert.equal(r.terminada, false);
  assert.equal(r.notas.length, 0);
  // Nueva ronda con todo acertado: sigue habiendo preguntas
  assert.equal(C.nuevaRonda(pool, { cantidad: 0 }).ids.length, pool.length);
  // Solo fallos: no hay ninguno aún
  assert.equal(C.nuevaRonda(pool, { soloFallos: true }).ids.length, 0);
  // Tras fallar una, aparece en «solo fallos» y se guarda
  const s2 = C.nuevaRonda(pool, { cantidad: 1 });
  C.puntuar(pool.find(q => q.id === s2.ids[0]), 'mal', 0);
  assert.equal(C.nuevaRonda(pool, { soloFallos: true }).ids.length, 1);
  const recargado = load(store).C;
  assert.equal(recargado.data.answers[s2.ids[0]].nota, 0);
});
test('una pregunta no se puntúa dos veces en la misma posición', () => {
  const { C, banco } = load();
  const pool = banco.filter(q => q.tema === '2');
  const s = C.nuevaRonda(pool, { cantidad: 3 });
  const q = pool.find(x => x.id === s.ids[0]);
  C.puntuar(q, 'a', 1); C.puntuar(q, 'b', 0);
  assert.equal(C.data.answers[q.id].intentos, 1);
  assert.equal(C.data.session.notas[0], 1);
});
test('las preguntas de examen van al final, sin mover el progreso guardado, y siguen en el temario', () => {
  const { banco } = load();
  const primera = banco.findIndex(q => q.examen);
  assert.equal(banco[primera].id.split('-')[1], '81'); // si cambia, los identificadores guardados dejan de corresponder
  assert.ok(banco.slice(primera).every(q => q.examen && q.pagina));
  assert.ok(!banco.some(q => /user action|\bUAN\b/i.test(q.enunciado + q.respuesta)));
});

test('ninguna corta se sale del temario y retirar una no cambia los ids de las demás', () => {
  const { banco } = load(), FIN = [48, 115, 166, 222, 284, 349, 406, 456, 515, 602];
  for (const q of banco) {
    const t = Number(q.tema);
    assert.ok(q.pagina >= (t === 1 ? 16 : FIN[t - 2] + 1) && q.pagina <= FIN[t - 1], `${q.id} p. ${q.pagina}: ${q.enunciado}`);
  }
  assert.ok(!banco.some(q => /contraste exige|POUR/.test(q.enunciado)));
  const ultima = banco.at(-1);
  assert.equal(ultima.id, 'c9-97');
});
