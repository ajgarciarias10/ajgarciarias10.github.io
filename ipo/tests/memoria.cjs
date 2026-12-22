const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const load = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
function boot(store = new Map()) {
  const context = vm.createContext({ window: {}, localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) } });
  for (const f of ['curso.js', 'actividades-datos.js', 'memoria-logica.js']) vm.runInContext(load(f), context);
  return { M: context.window.IPOMemoria, D: vm.runInContext('ACTIVIDADES', context), store };
}
const ID = '1|Eficacia', HOY = '2026-10-01';
test('remembered concepts come back later each time and forgotten ones the same day', () => {
  const { M } = boot(); let hoy = HOY; const fechas = [];
  for (let i = 0; i < 4; i++) { M.puntuar(ID, 2, hoy); hoy = M.data.cards[ID].due; fechas.push(hoy); }
  assert.deepEqual(fechas, ['2026-10-02', '2026-10-05', '2026-10-12', '2026-10-26']);
  M.puntuar(ID, 0, hoy); assert.equal(M.data.cards[ID].due, hoy); assert.equal(M.data.cards[ID].box, 0);
});
test('repeating a concept early does not inflate it, and progress survives a reload', () => {
  const { M, store } = boot(); M.puntuar(ID, 2, HOY); M.puntuar(ID, 2, HOY);
  assert.equal(M.data.cards[ID].box, 1); assert.equal(boot(store).M.data.cards[ID].due, '2026-10-02');
});
test('new concepts are limited per day', () => {
  const { M } = boot(); const e = M.estado([1, 2], HOY); assert.equal(e.nuevas.length, 8);
  e.nuevas.forEach(c => M.puntuar(c.id, 2, HOY));
  assert.equal(M.estado([1, 2], HOY).nuevas.length, 0); assert.equal(M.estado([1, 2], '2026-10-02').pendientes.length, 8);
});
test('typed answers ignore accents, case and articles, and accept known aliases', () => {
  const { M } = boot(); const c = t => M.conceptos([2, 5, 8]).find(x => x.termino === t);
  assert.ok(M.coincide(' la MEMORIA iconica', c('Memoria icónica'))); assert.ok(M.coincide('i18n', c('Internacionalización')));
  assert.ok(M.coincide('4.5:1', c('4,5:1'))); assert.ok(!M.coincide('', c('Conos'))); assert.ok(!M.coincide('bastones', c('Conos')));
});
test('all ten topics have valid, unambiguous content that syncs with the account', () => {
  const { M, D } = boot(); assert.equal(Object.keys(D).length, 10);
  const todos = M.conceptos(Object.keys(D));
  for (const campo of ['id', 'termino', 'def']) assert.equal(new Set(todos.map(c => c[campo])).size, todos.length, campo);
  for (const [t, d] of Object.entries(D)) {
    assert.ok(d.conceptos.length >= 5 && d.clasificar.length, t);
    for (const a of d.clasificar) a.grupos.forEach((_, g) => assert.ok(a.items.some(i => i[1] === g), `${t} ${a.titulo}`));
    for (const a of d.clasificar) assert.ok(a.items.every(i => a.grupos[i[1]]));
    for (const a of d.ordenar || []) assert.equal(new Set(a.pasos).size, a.pasos.length);
  }
  assert.match(load('cuenta-datos.js'), /'ipo_memoria_v1'/);
});
