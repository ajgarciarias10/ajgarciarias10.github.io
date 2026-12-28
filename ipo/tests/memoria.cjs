const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const load = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
function boot(store = new Map()) {
  const context = vm.createContext({ window: {}, localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) } });
  for (const f of ['curso.js', 'actividades-datos.js', 'actividades-extra.js', 'actividades-bateria.js', 'actividades-examen.js', 'tarjetas-datos.js', 'memoria-logica.js']) vm.runInContext(load(f), context);
  return { T: vm.runInContext('TARJETAS', context), M: context.window.IPOMemoria, D: vm.runInContext('ACTIVIDADES', context), store };
}
const ID = '1|Efectividad', HOY = '2026-10-01';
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
  assert.ok(!M.coincide('', c('Conos'))); assert.ok(!M.coincide('bastones', c('Conos')));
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
test('quick questions are well formed and failed ones come first next time', () => {
  const { M, store } = boot(); const temas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  for (const tipo of ['vf', 'huecos', 'intruso']) {
    const qs = M.rapidas(tipo, temas); assert.equal(new Set(qs.map(q => q.id)).size, qs.length);
    for (const q of qs) { assert.ok(q.opciones[q.correcta] && q.porque, q.id); assert.equal(new Set(q.opciones).size, q.opciones.length); }
  }
  assert.ok(M.rapidas('huecos', temas).every(q => q.texto.split('___').length === 2));
  for (const t of temas) { const vf = M.rapidas('vf', [t]), v = vf.filter(q => q.correcta === 0).length / vf.length; assert.ok(v >= 0.4 && v <= 0.6, `tema ${t}: ${v}`); }
  const [a, b] = M.rapidas('vf', [1]); M.responder(a.id, true); M.responder(b.id, false);
  const orden = boot(store).M.rapidas('vf', [1]); assert.equal(orden[0].id, b.id); assert.equal(orden.at(-1).id, a.id);
});
test('every activity cites a page of the syllabus and leaves out what it does not cover', () => {
  const { M, D } = boot(); const temas = Object.keys(D);
  const RANGO = { 1: [16, 48], 2: [49, 115], 3: [116, 166], 4: [167, 222], 5: [223, 284], 6: [285, 349], 7: [350, 406], 8: [407, 456], 9: [457, 515], 10: [516, 602] };
  const OTRO_TEMA = ['1|Efectividad', '1|Eficiencia', '1|Satisfacción']; // el tema 9 los define mejor
  const items = [...M.conceptos(temas), ...M.rapidas('vf', temas), ...M.rapidas('huecos', temas), ...M.rapidas('intruso', temas)];
  for (const i of items) {
    const [min, max] = RANGO[i.tema]; if (OTRO_TEMA.includes(i.id) || /efectividad/.test(i.texto)) continue;
    assert.ok(i.pagina >= min && i.pagina <= max, `${i.id} p. ${i.pagina}`);
  }
  assert.doesNotMatch((load('actividades-datos.js') + load('actividades-extra.js') + load('actividades-bateria.js') + load('actividades-examen.js') + load('lecciones-datos.js') + load('tarjetas-datos.js')).replace(/\/\*[\s\S]*?\*\//g, ''), /Fitts|Hick|Gestalt|UAN|Petri|\bSUS\b|severidad/);
});
test('every card asks something concrete and answers it with a full sentence and key points', () => {
  const { M, D, T } = boot(), lista = M.conceptos(Object.keys(D));
  assert.deepEqual(Object.keys(T).sort(), lista.map(c => c.id).sort());
  for (const { id, tarjeta: [pregunta, respuesta, puntos] } of lista) {
    assert.match(pregunta, /¿.+\?/, id);
    assert.ok(respuesta.length >= 20 && respuesta.length <= 230 && /[.]$/.test(respuesta), id);
    assert.ok(puntos.length >= 1 && puntos.length <= 4 && puntos.every(p => p.length <= 220), id);
  }
  assert.equal(new Set(lista.map(c => c.tarjeta[0])).size, lista.length);
});

test('each topic has at least 40 quick questions and several exercises of every kind', () => {
  const { M, D } = boot();
  for (const t of Object.keys(D)) {
    const n = M.rapidas('vf', [t]).length + M.rapidas('huecos', [t]).length;
    assert.ok(n >= 40, `tema ${t}: ${n}`);
    assert.ok(M.rapidas('intruso', [t]).length >= 4 && D[t].relacionar.length >= 4 && D[t].clasificar.length >= 3 && D[t].ordenar.length >= 2, t);
    for (const a of D[t].relacionar) { assert.ok(a.parejas.length >= 3 && a.parejas.length <= 5, a.titulo); for (const k of [0, 1]) assert.equal(new Set(a.parejas.map(p => p[k])).size, a.parejas.length, a.titulo); }
    const titulos = ['relacionar', 'clasificar', 'ordenar'].flatMap(k => D[t][k].map(a => k + a.titulo)); assert.equal(new Set(titulos).size, titulos.length);
  }
});
test('failed exercises come first, unseen ones next, and the battery counts the last attempt', () => {
  const { M, store } = boot(), lista = M.actividades('relacionar', [4]), total = M.bateria(4).total;
  M.responder(lista[0].id, true); M.responder(lista[1].id, false);
  const otra = boot(store).M, orden = otra.actividades('relacionar', [4]);
  assert.equal(orden[0].id, lista[1].id); assert.equal(orden.at(-1).id, lista[0].id);
  assert.deepEqual({ ...otra.bateria(4) }, { total, bien: 1, mal: 1 });
});

test('lessons cover every page of the topic in order and each section ends with exam-level statements', () => {
  const { M } = boot(), context = vm.createContext({}); vm.runInContext(load('lecciones-datos.js'), context);
  const L = vm.runInContext('LECCIONES', context), FIN = [48, 115, 166, 222, 284, 349, 406, 456, 515, 602];
  for (let t = 1; t <= 10; t++) {
    let pagina = t === 1 ? 16 : FIN[t - 2] + 1; const vf = M.rapidas('vf', [t]); assert.ok(vf.length >= 40, t);
    for (const a of L[t]) {
      assert.equal(a.paginas[0], pagina, a.titulo); pagina = a.paginas[1] + 1;
      assert.ok(a.puntos.length >= 3 && a.trampas.length, a.titulo);
      assert.ok(vf.some(q => q.pagina >= a.paginas[0] && q.pagina <= a.paginas[1]), a.titulo);
    }
    assert.equal(pagina - 1, FIN[t - 1], t);
  }
});

test('the five phases of creating a metaphor are listed completely and in order (p. 141)', () => {
  const context = vm.createContext({}); vm.runInContext(load('actividades-datos.js') + load('lecciones-datos.js'), context);
  const fases = vm.runInContext('ACTIVIDADES[3].ordenar', context).find(a => /Fases/.test(a.titulo)).pasos;
  assert.equal(fases.join('|'), 'Definición funcional|Identificación de problemas del usuario|Generación de la metáfora|Evaluación de la metáfora|Diseño de la metáfora');
  assert.match(vm.runInContext('LECCIONES[3]', context).flatMap(a => a.puntos).join(' '), /Cinco fases:[^.]*evaluación y diseño/);
});
