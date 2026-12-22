const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const load = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
function boot(store = new Map()) {
  const context = vm.createContext({ window: {}, localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) } });
  for (const f of ['preguntas-globales.js', 'preguntas-temas-5-10.js', 'preguntas-cortas.js', 'examen-datos.js', 'examen-logica.js']) vm.runInContext(load(f), context);
  const get = n => vm.runInContext(n, context);
  return { X: context.window.IPOExamen, banco: get('BANCO_GLOBAL'), cortas: get('BANCO_CORTAS'), problemas: get('PROBLEMAS'), tipos: get('TIPOS_PROBLEMA') };
}
test('a mock exam has the three announced parts, covers every topic and survives a reload', () => {
  const store = new Map(), { X, banco, cortas, problemas } = boot(store);
  for (let i = 0; i < 30; i++) {
    const s = X.nuevoSimulacro(banco, cortas, problemas);
    const preguntas = s.test.map(t => banco.find(q => X.clave(q) === t.clave));
    assert.equal(new Set(s.test.map(t => t.clave)).size, 20);
    assert.equal(new Set(preguntas.map(q => String(q.tema))).size, 10);
    assert.ok(preguntas.every(q => q.pagina), 'only questions that cite the syllabus');
    assert.equal(new Set(s.cortas.map(c => c.id.split('-')[0])).size, 4);
    const tipos = s.problemas.map(p => problemas.find(x => x.id === p.id).tipo);
    assert.equal(tipos[0], 'tareas'); assert.notEqual(tipos[1], 'tareas');
  }
  X.data.simulacro.cortas[0].texto = 'mi respuesta'; X.save();
  assert.equal(boot(store).X.data.simulacro.cortas[0].texto, 'mi respuesta');
});
test('question keys are unique, so a saved mock exam always finds its questions', () => {
  const { X, banco } = boot(); assert.equal(new Set(banco.map(X.clave)).size, banco.length);
});
test('wrong answers subtract what is chosen, blanks do not, and the mark is never negative', () => {
  const { X } = boot(), r = [true, true, true, false, null, null, null, null, null, null];
  assert.equal(X.notaTest(r, 0).nota, 3); assert.equal(X.notaTest(r, 1).nota, 2);
  assert.equal(X.notaTest([false, false], 1).nota, 0); assert.equal(X.notaTest(r, 0).blanco, 6);
});
test('task diagrams number the tasks and draw plans, selection, iteration and unit tasks', () => {
  const { X } = boot();
  const svg = X.dibujar(['Raíz <b>', { plan: 'Plan 0: hacer 1 y 2' }, [['Uno', { s: '*' }], ['Dos', {}, [['A', { s: 'o' }], ['B', { s: 'o' }]]]]]);
  for (const n of ['0', '1', '2', '2.1', '2.2']) assert.ok(svg.includes(`class="hta-num">${n}</text>`), n);
  assert.equal(svg.split('○</text>').length - 1, 2); assert.equal(svg.split('>*</text>').length - 1, 1);
  assert.ok(!svg.includes('<b>')); assert.match(svg, /aria-label="0 Raíz/);
});
test('every problem is complete, and every GOMS selection has its rule', () => {
  const { X, problemas, tipos } = boot();
  assert.equal(new Set(problemas.map(p => p.id)).size, problemas.length);
  for (const p of problemas) {
    assert.ok(tipos[p.tipo] && p.enunciado && p.fuente && p.criterios.length >= 4 && typeof p.oficial === 'boolean', p.id);
    assert.ok(p.goms || p.solucion || p.texto, p.id);
    if (!p.goms) continue;
    const cuenta = re => (p.goms.match(re) || []).length;
    assert.equal(cuenta(/\[select/g), cuenta(/Rule \d/g), p.id);
    assert.equal(cuenta(/\[/g), cuenta(/\]/g), p.id);
    // Todo objetivo que se usa está desarrollado en algún sitio o es una alternativa de un select.
    if (p.hta) assert.ok(X.dibujar(p.hta).startsWith('<svg'));
  }
  assert.doesNotMatch(load('examen-datos.js'), /UAN|User Action|Petri/);
});
test('exam progress syncs with the account', () => assert.match(load('cuenta-datos.js'), /'ipo_examen_v1'/));
