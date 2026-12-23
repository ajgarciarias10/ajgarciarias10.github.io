'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.join(__dirname, '..'), load = f => fs.readFileSync(path.join(root, f), 'utf8');
function boot(store = new Map(), guardar = true) {
  const context = vm.createContext({ Date, Math, JSON, Set, Map, Event, URLSearchParams,
    localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => { if (!guardar) throw new Error('lleno'); store.set(k, v); } } });
  context.window = context;
  for (const f of ['curso.js', 'actividades-datos.js', 'actividades-extra.js', 'actividades-bateria.js', 'actividades-examen.js', 'tarjetas-datos.js', 'examen-datos.js', 'memoria-logica.js', 'academia-logica.js']) vm.runInContext(load(f), context);
  return { M: context.IPOMemoria, A: context.IPOAcademia, store };
}
const plano = x => JSON.parse(JSON.stringify(x));

test('every Memorizar session is stored, and survives a reload', () => {
  const { M, store } = boot();
  for (const tipo of ['relacionar', 'clasificar', 'ordenar', 'practica']) M.registrar({ tipo, tema: 4, aciertos: 3, intentos: 4 });
  const otra = boot(store).M;
  assert.deepEqual(plano(otra.data.historial.map(s => s.tipo)), ['practica', 'ordenar', 'clasificar', 'relacionar']);
  assert.equal(otra.data.practicas[4].mejor, 75);
  otra.registrar({ tipo: 'practica', tema: 4, aciertos: 1, intentos: 4 });
  assert.equal(otra.data.practicas[4].mejor, 75, 'a worse result keeps the best one');
});
test('a session left halfway can be resumed and never counts as a completed practice', () => {
  const { M, store } = boot();
  M.guardarSesion({ tipo: 'practica', tema: '4', hechos: 1, aciertos: 1, intentos: 1, pasos: [['vf', 'x']], fallados: [] });
  const otra = boot(store).M;
  assert.equal(otra.data.sesion.pasos.length, 1);
  otra.registrar({ ...otra.data.sesion, completa: false });
  assert.equal(otra.data.sesion, null);
  assert.equal(otra.data.historial[0].completa, false);
  assert.equal(otra.data.practicas[4], undefined);
});
test('data saved by the previous version is kept', () => {
  const store = new Map([['ipo_memoria_v1', JSON.stringify({ version: 1, cards: { '1|Interfaz': { box: 3, due: '2020-01-01', first: '2020-01-01' } }, rapidas: { a: 1 } })]]);
  const { M, A } = boot(store);
  assert.equal(M.data.cards['1|Interfaz'].box, 3);
  assert.equal(M.data.rapidas.a, 1);
  assert.equal(A.hoy().ahora.id, 'repaso');
});
test('a full storage is reported', () => {
  const { M } = boot(new Map(), false);
  M.registrar({ tipo: 'vf', tema: 1, aciertos: 1, intentos: 1 });
  assert.equal(M.storageOK, false);
});
test('lessons feed the review: right comes back tomorrow, wrong today, and a known concept is not demoted', () => {
  const { M } = boot(), hoy = M.hoyISO();
  const [a, b, c] = M.conceptos([1]);
  M.aprender(a.id, true); M.aprender(b.id, false);
  assert.ok(M.data.cards[a.id].due > hoy);
  assert.equal(M.data.cards[b.id].due, hoy);
  M.data.cards[c.id] = { box: 4, due: '2999-01-01', first: hoy };
  M.aprender(c.id, true);
  assert.equal(M.data.cards[c.id].box, 4);
});
test('the course opens with the first lesson and advances step by step', () => {
  const store = new Map(), { M, A } = boot(store);
  assert.equal(A.hoy().ahora.href, 'leccion.html?tema=1');
  M.leccion(1, { hecha: true });
  assert.equal(A.siguiente(1).id, 'practicar');
  M.registrar({ tipo: 'practica', tema: 1, aciertos: 7, intentos: 10 });
  assert.equal(A.siguiente(1).id, 'test');
  store.set('ipo_tests_v1', JSON.stringify({ answers: Object.fromEntries(Array.from({ length: 30 }, (_, i) => [i, { correct: true, tema: '1', at: Date.now() }])) }));
  assert.equal(A.siguiente(1).id, 'cortas');
  store.set('ipo_cortas_v1', JSON.stringify({ answers: Object.fromEntries([1, .5, .5, 1, 0].map((nota, i) => [i, { nota, tema: 1, at: Date.now() }])) }));
  assert.equal(A.tema(1).superado, true);
  assert.equal(A.siguiente().tema, 2);
  assert.equal(A.hoy().lista.find(x => x.id === 'paso').hecho, true);
});
test('only topics 4, 6 and 9 ask for problems, and failed questions become a task', () => {
  const store = new Map(), { A } = boot(store);
  assert.deepEqual(plano(A.TEMAS.filter(t => A.pasos(t).some(p => p.id === 'problemas'))), [4, 6, 9]);
  store.set('ipo_tests_v1', JSON.stringify({ answers: Object.fromEntries(Array.from({ length: 5 }, (_, i) => [i, { correct: false, tema: '1', at: 1 }])) }));
  assert.ok(A.hoy().lista.some(x => x.id === 'fallos' && !x.hecho));
});
test('the streak counts consecutive days and holds until today ends', () => {
  const { M, A } = boot(), atras = n => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - n); return d.getTime(); };
  M.data.historial = [1, 2, 4].map(n => ({ at: atras(n), tipo: 'vf', tema: '1', aciertos: 1, intentos: 1, completa: true }));
  assert.equal(A.actividad().racha, 2);
  assert.equal(A.actividad().dias.size, 3);
});
test('every step links to a page that exists and is in one of the four sections', () => {
  const { A } = boot(), nav = load('nav.js');
  for (const t of A.TEMAS) for (const p of A.pasos(t)) assert.ok(fs.existsSync(path.join(root, p.href.split('?')[0])), p.href);
  for (const f of fs.readdirSync(root).filter(f => f.endsWith('.html') && load(f).includes('nav.js'))) {
    const nombre = f.replace('.html', '');
    assert.ok(nav.includes(`'${f}'`) || /^tema-\d+$/.test(nombre) || new RegExp(`\\b${nombre}\\b`).test(nav), `${f} is not in the navigation`);
  }
});

test('progress made before the academy counts: quick questions, tests, short answers and the topic in hand', () => {
  const at = Date.now() - 864e5 * 3, store = new Map([
    ['ipo_memoria_v1', JSON.stringify({ version: 1, cards: {}, rapidas: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`vf|4|p${i}`, i < 8 ? 1 : 0])) })],
    ['ipo_tests_v1', JSON.stringify({ answers: Object.fromEntries(Array.from({ length: 32 }, (_, i) => [i, { correct: true, tema: '4', at }])) })],
    ['ipo_cortas_v1', JSON.stringify({ answers: Object.fromEntries([1, 1, 1, 1].map((nota, i) => [i, { nota, tema: 4, at }])) })]]);
  const { A, M } = boot(store), hecho = Object.fromEntries(A.pasos(4).map(p => [p.id, p.hecho]));
  assert.deepEqual(hecho, { aprender: false, practicar: true, test: true, cortas: true, problemas: false });
  assert.equal(M.data.practicas[4].mejor, 80);
  for (let i = 0; i < 10; i++) M.responder(`vf|4|p${i}`, true);
  assert.equal(boot(store).M.data.practicas[4].mejor, 80, 'converted only once');
  assert.equal(A.hoy().paso.tema, 4, 'it continues with the topic in hand, not with topic 1');
  assert.ok(A.actividad().dias.size);
});
