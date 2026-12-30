const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
function load(store = new Map(), blocked = false) {
  const context = vm.createContext({ Date, Math, JSON, Set, Event,
    localStorage: { getItem: k => { if (blocked) throw Error(); return store.get(k) || null; },
      setItem: (k, v) => { if (blocked) throw Error(); store.set(k, v); } },
    window: { dispatchEvent() {} } });
  for (const file of ['curso.js', 'progreso.js', 'preguntas-globales.js', 'preguntas-temas-5-10.js', 'preguntas-extra.js']) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context);
  return { app: context.window.IPOStudy, pool: vm.runInContext('BANCO_GLOBAL', context), context, store };
}
test('40 unique questions, answer persistence, option order and cursor restored', () => {
  const { app, pool, store } = load();
  const s = app.session('global', pool);
  assert.equal(s.ids.length, 40);
  assert.equal(new Set(s.ids).size, 40);
  const q = pool.find(q => app.identity(q) === s.ids[0]);
  app.answer(s, q, 0);
  app.answer(s, q, 0);
  assert.equal(s.responses.length, 1);
  s.index = 1; app.save();
  const restored = load(store).app.session('global', pool);
  assert.equal(restored.index, 1);
  assert.equal(JSON.stringify(restored.orders), JSON.stringify(s.orders));
  assert.equal(restored.responses[0], 0);
});
test('correct questions excluded across banks and tests; errors return until corrected', () => {
  const { app, pool } = load();
  const q = pool[0], q2 = pool[1];
  const s = app.session('topic', [q, q2]);
  const first = pool.find(q => app.identity(q) === s.ids[0]);
  app.answer(s, first, first.opciones.findIndex(o => !o.correcta));
  assert.equal(app.eligible([first], true).length, 1);
  const retry = app.session('retry', [first], true);
  app.answer(retry, first, first.opciones.findIndex(o => o.correcta));
  assert.equal(app.eligible([first]).length, 0);
  assert.equal(app.eligible([first], true).length, 0);
  assert.ok(!app.session('new', pool).ids.includes(app.identity(first)));
});
test('completion requires every answer; records weekly totals and due reminders', () => {
  const { app, pool, store } = load();
  const q = pool[0];
  store.set('ipo_recordatorios_v1', JSON.stringify({ repasos: [
    { tema: q.tema, fecha: '2000-01-01', hecho: false },
    { tema: '9', fecha: '2000-01-01', hecho: false },
    { tema: q.tema, fecha: '2099-01-01', hecho: false }
  ] }));
  const s = app.session('single', [q]);
  assert.equal(s.completed, false);
  app.answer(s, q, 0);
  assert.equal(s.completed, true);
  const stats = app.data.weeks[app.week()][q.tema];
  assert.equal(stats.answered, 1); assert.equal(stats.tests, 1);
  const reminders = JSON.parse(store.get('ipo_recordatorios_v1')).repasos;
  assert.deepEqual(reminders.map(r => r.hecho), [true, false, false]);
});
test('queued questions mastered in another session are not repeated', () => {
  const { app, pool } = load();
  const saved = app.session('saved', pool.slice(0, 3));
  const q = pool.find(q => app.identity(q) === saved.ids[0]);
  app.answer(app.session('elsewhere', [q]), q, 0);
  assert.ok(!app.session('saved', pool.slice(0, 3)).ids.includes(app.identity(q)));
});
test('small or exhausted banks do not pad tests; unavailable storage remains usable', () => {
  const { app, pool } = load(new Map(), true);
  const s = app.session('small', [pool[0]]);
  assert.equal(s.ids.length, 1); assert.equal(app.storageOK, false);
  app.answer(s, pool[0], 0);
  assert.equal(app.session('empty', [pool[0]]).ids.length, 0);
});
test('topic and global question identities match for all existing banks', () => {
  const { app, pool } = load();
  for (const [file, tema] of [['preguntas.js', '1'], ['preguntas-tema-2.js', '2'], ['preguntas-tema-3.js', '3'], ['preguntas-tema-4.js', '4'], ['preguntas-tema-5.js', '5'], ['preguntas-tema-6.js', '6'], ['preguntas-tema-7.js', '7'], ['preguntas-tema-8.js', '8'], ['preguntas-tema-9.js', '9'], ['preguntas-tema-10.js', '10']]) {
    const context = vm.createContext({});
    if (Number(tema) >= 8) vm.runInContext(fs.readFileSync(path.join(root, 'preguntas-temas-5-10.js'), 'utf8'), context);
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context);
    const local = vm.runInContext('BANCO', context);
    local.forEach(q => assert.ok(pool.some(g => app.identity(g) === app.identity({ ...q, tema })), `${file}: ${q.id}`));
  }
});
test('all ten topics offer full banks with valid answers and source pages', () => {
  const { pool, context } = load(), TEMAS = vm.runInContext('TEMAS_CURSO', context);
  assert.equal(pool.length, 832);
  assert.equal(new Set(pool.map(q => JSON.stringify([q.tema, q.enunciado]))).size, pool.length);
  for (let tema = 1; tema <= 10; tema++) {
    const questions = pool.filter(q => q.tema === String(tema));
    assert.ok(questions.length >= 40, `Tema ${tema}: ${questions.length} preguntas`);
    assert.equal(new Set(questions.map(q => q.bloqueIndex)).size, 5, `Tema ${tema}: apartados`);
    questions.forEach(q => {
      assert.equal(q.opciones.length, 4, q.enunciado);
      assert.equal(q.opciones.filter(o => o.correcta).length, 1, q.enunciado);
      if (q.pagina) {
        const [start, end] = TEMAS[tema].paginas.split('–').map(Number);
        assert.ok(q.pagina >= start && q.pagina <= end, q.enunciado);
      }
    });
  }
});
test('all topic quiz pages render, reject skipping, finish and resume with saved answers', () => {
  for (const page of ['tema-1.html','tema-2.html','tema-3.html','tema-4.html','tema-5.html','tema-6.html','tema-7.html','tema-8.html','tema-9.html','tema-10.html','generador.html']) {
    const html = fs.readFileSync(path.join(root, page), 'utf8');
    const elements = new Map();
    const element = () => ({ classList: { add() {}, remove() {}, toggle() {} }, focus() {}, before() {},
      after() {}, setAttribute() {}, textContent: '', innerHTML: '', children: [], hidden: false, parentElement: { classList: { add() {}, remove() {}, toggle() {} } } });
    [...html.matchAll(/id="([^"]+)"/g)].forEach(m => elements.set(m[1], element()));
    ['test-progress','test-save','test-status'].forEach(id => elements.set(id, element()));
    const document = { documentElement: { dataset: { tema: html.match(/data-tema="([^"]+)"/)?.[1] } },
      getElementById: id => elements.get(id) || null, querySelector: () => element(),
      querySelectorAll: () => [], createElement: element, activeElement: { tagName: 'BODY' } };
    const store = new Map();
    const context = vm.createContext({ document, location: { search: '' }, URLSearchParams, Date, Math, JSON, Set, Event,
      localStorage: { getItem: k => store.get(k) || null, setItem: (k, v) => store.set(k, v) } });
    context.window = context; context.addEventListener = () => {}; context.dispatchEvent = () => {};
    const scripts = [...html.matchAll(/<script (?:src|type="text\/plain" data-ipo-script)="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'nav.js' && f !== 'repasos-semanales.js' && !f.startsWith('cuenta-') && f !== 'cuenta.js' && !f.startsWith('https:'));
    scripts.forEach(file => vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context));
    if (!scripts.includes('preguntas-globales.js')) vm.runInContext(fs.readFileSync(path.join(root, 'preguntas-globales.js'), 'utf8'), context);
    vm.runInContext(fs.readFileSync(path.join(root, 'repasos-semanales.js'), 'utf8'), context);
    const initial = vm.runInContext('session.ids[0]', context);
    vm.runInContext('nextRandomQuestion()', context);
    assert.equal(vm.runInContext('session.ids[session.index]', context), initial, page);
    const length = vm.runInContext('session.ids.length', context);
    for (let i = 0; i < length; i++) {
      vm.runInContext('handleAnswer(currentQuestion.opciones.findIndex(o => o.correcta))', context);
      if (i < length - 1) vm.runInContext('nextRandomQuestion()', context);
    }
    assert.equal(vm.runInContext('session.completed', context), true, page);
    vm.runInContext('openSession()', context);
    assert.equal(vm.runInContext('countCorrect', context), length, page);
    // Por defecto el test es repetible: vuelve a incluir las preguntas ya acertadas.
    vm.runInContext('openSession(true)', context);
    assert.equal(vm.runInContext('session.repeat', context), true, page);
    assert.equal(vm.runInContext('session.ids.length', context), length, page);
    // Sin repetir, las acertadas se excluyen.
    vm.runInContext('repeatMode = false; openSession(true)', context);
    const ids = vm.runInContext('session.ids', context);
    assert.ok(!ids.includes(initial), page);
  }
});
test('a correction round resumes after reload and can be repeated', () => {
  const html = fs.readFileSync(path.join(root, 'tema-1.html'), 'utf8');
  const store = new Map();
  function boot() {
    const elements = new Map();
    const element = () => ({ classList: { add() {}, remove() {}, toggle() {} }, focus() {}, before() {},
      after() {}, setAttribute() {}, textContent: '', innerHTML: '', children: [], hidden: false,
      parentElement: { classList: { add() {}, remove() {}, toggle() {} } } });
    [...html.matchAll(/id="([^"]+)"/g)].forEach(m => elements.set(m[1], element()));
    ['test-progress', 'test-save', 'test-status'].forEach(id => elements.set(id, element()));
    const document = { documentElement: { dataset: { tema: '1' } },
      getElementById: id => elements.get(id) || null, querySelector: () => element(),
      querySelectorAll: () => [], createElement: element, activeElement: { tagName: 'BODY' } };
    const context = vm.createContext({ document, location: { search: '' }, URLSearchParams, Date, Math, JSON, Set, Event,
      localStorage: { getItem: k => store.get(k) || null, setItem: (k, v) => store.set(k, v) } });
    context.window = context; context.addEventListener = () => {}; context.dispatchEvent = () => {};
    const scripts = [...html.matchAll(/<script (?:src|type="text\/plain" data-ipo-script)="([^"]+)"/g)]
      .map(m => m[1]).filter(f => f !== 'nav.js' && f !== 'repasos-semanales.js' &&
        !f.startsWith('cuenta-') && f !== 'cuenta.js' && !f.startsWith('https:'));
    scripts.forEach(file => vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context));
    return context;
  }
  let context = boot();
  vm.runInContext(`for (let i = 0, n = session.ids.length; i < n; i++) {
    handleAnswer(currentQuestion.opciones.findIndex(o => i === 0 ? !o.correcta : o.correcta));
    if (i < n - 1) nextRandomQuestion();
  }
  startCorrection();
  handleAnswer(currentQuestion.opciones.findIndex(o => !o.correcta));`, context);
  assert.equal(vm.runInContext('session.completed', context), true);
  const correctionKey = vm.runInContext('sessionKey()', context);
  context = boot();
  assert.equal(vm.runInContext('sessionKey()', context), correctionKey);
  assert.equal(vm.runInContext('session.completed && correctionIds !== null', context), true);
  vm.runInContext('startCorrection(); handleAnswer(currentQuestion.opciones.findIndex(o => o.correcta));', context);
  assert.equal(vm.runInContext('session.completed && pendingFailures().length === 0', context), true);
  vm.runInContext('leaveCorrection()', context);
  assert.equal(vm.runInContext('onlyFailed', context), false);
  assert.equal(vm.runInContext('IPOStudy.data.activeCorrections[correctionKey]', context), undefined);
});

test('repeat mode: a test can be taken again, including already-correct questions', () => {
  const { app, pool } = load();
  const subset = pool.slice(0, 5);
  const first = app.session('rep', subset, false, true, true);
  assert.equal(first.ids.length, 5);
  assert.equal(first.repeat, true);
  first.ids.forEach((id, i) => {
    const q = subset.find(x => app.identity(x) === id);
    first.index = i;
    app.answer(first, q, q.opciones.findIndex(o => o.correcta));
  });
  assert.equal(first.completed, true);
  // Sin repetir: todo acertado, no queda nada.
  assert.equal(app.session('sin', subset, false, true, false).ids.length, 0);
  // Repitiendo: vuelven las 5 preguntas.
  const second = app.session('rep', subset, false, true, true);
  assert.equal(second.ids.length, 5);
  assert.equal(second.completed, false);
  // Mismo test otra vez: mismas preguntas, sin respuestas.
  const again = app.replay('rep', subset);
  assert.deepEqual([...again.ids].sort(), [...second.ids].sort());
  assert.equal(again.responses.length, 0);
});
test('repeat mode keeps queued questions even if mastered elsewhere', () => {
  const { app, pool } = load();
  const subset = pool.slice(0, 3);
  const s = app.session('r2', subset, false, true, true);
  const q0 = subset.find(x => app.identity(x) === s.ids[0]);
  app.answer(s, q0, q0.opciones.findIndex(o => o.correcta));
  s.index = 1;
  const q2 = subset.find(x => app.identity(x) === s.ids[2]);
  const other = app.session('otro', [q2], false, true, true);
  app.answer(other, q2, q2.opciones.findIndex(o => o.correcta));
  assert.equal(app.session('r2', subset, false, false, true).ids.length, 3);
});

test('the extra questions cite the syllabus, do not give away the answer by length and reach the topic tests', () => {
  const { app, pool } = load(), extra = pool.slice(432);
  assert.equal(extra.length, 400);
  const larga = extra.filter(q => { const n = q.opciones.map(o => o.texto.length); return n[0] > Math.max(...n.slice(1)); }).length;
  assert.ok(larga / extra.length < 0.6, `${larga} of ${extra.length} have the correct option as the longest`);
  for (const q of extra) { assert.ok(q.pagina && q.bloqueNombre, q.enunciado); assert.equal(new Set(q.opciones.map(o => o.texto)).size, 4); assert.doesNotMatch(JSON.stringify(q), /Fitts|Hick|Gestalt|UAN|Petri|SUS|severidad/); }
  const context = vm.createContext({ document: { documentElement: { dataset: { tema: '4' } } } });
  for (const f of ['preguntas-tema-4.js', 'preguntas-extra.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), context);
  const local = vm.runInContext('BANCO', context);
  assert.equal(local.length, 80);
  local.forEach(q => assert.ok(pool.some(g => app.identity(g) === app.identity({ ...q, tema: '4' }))));
});
test('questions without a syllabus page never come up, not even to correct an old failure', () => {
  const { app, pool } = load(), suelta = pool.find(q => q.pagina === null);
  assert.ok(!app.eligible(pool, false, true).includes(suelta));
  app.data.answers[app.identity(suelta)] = { correct: false, at: 1, tema: suelta.tema };
  assert.ok(!app.eligible(pool, true).includes(suelta));
});
test('the mixed test combines the chosen topics, remembers them and keeps storage bounded', () => {
  const html = fs.readFileSync(path.join(root, 'generador.html'), 'utf8');
  const store = new Map();
  function boot(search = '') {
    const elements = new Map();
    const element = () => ({ classList: { add() {}, remove() {}, toggle() {} }, focus() {}, before() {}, after() {},
      setAttribute() {}, textContent: '', innerHTML: '', children: [], hidden: false,
      parentElement: { classList: { add() {}, remove() {}, toggle() {} } } });
    [...html.matchAll(/id="([^"]+)"/g)].forEach(m => elements.set(m[1], element()));
    ['test-progress', 'test-save', 'test-status'].forEach(id => elements.set(id, element()));
    const document = { documentElement: { dataset: {} }, getElementById: id => elements.get(id) || null,
      querySelector: element, querySelectorAll: () => [], createElement: element, activeElement: { tagName: 'BODY' } };
    const context = vm.createContext({ document, location: { search, pathname: '/' }, history: { replaceState() {} },
      URLSearchParams, Date, Math, JSON, Set, Event,
      localStorage: { getItem: k => store.get(k) || null, setItem: (k, v) => store.set(k, v) } });
    context.window = context; context.addEventListener = () => {}; context.dispatchEvent = () => {};
    [...html.matchAll(/data-ipo-script="([^"]+)"/g)].map(m => m[1]).filter(f => !f.startsWith('cuenta'))
      .forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), context));
    return code => vm.runInContext(code, context);
  }
  const themes = '[...new Set(session.ids.map(id => JSON.parse(id)[0]))].sort((a, b) => a - b).join()';
  let run = boot();
  assert.equal(run('activeTema'), 'all');
  ['7', '2', '5'].forEach(t => run(`toggleTema('${t}')`));
  assert.equal(run('activeTema'), '2,5,7');
  assert.equal(run('session.ids.length'), 40);
  assert.ok(run(themes).split(',').every(t => ['2', '5', '7'].includes(t)));
  // Solo queda guardada la mezcla abierta, no las intermedias.
  assert.equal(run(`Object.keys(IPOStudy.data.sessions).filter(k => JSON.parse(k)[1].includes(',')).length`), 1);
  run('handleAnswer(0)');
  const first = run('session.ids[0]');
  run(`toggleTema('9')`); run(`toggleTema('9')`);
  assert.equal(run('session.ids[0]'), first, 'an unfinished mix is resumed');
  assert.equal(run('session.responses.length'), 1);
  run = boot();
  assert.equal(run('activeTema'), '2,5,7', 'the selection survives a reload');
  assert.equal(run('session.ids[0]'), first);
  run(`toggleTema('2'); toggleTema('5'); toggleTema('7')`);
  assert.equal(run('activeTema'), 'all', 'removing the last topic goes back to all');
  assert.equal(boot('?tema=8,3,99')('activeTema'), '3,8');
  assert.equal(boot('?tema=all')('activeTema'), 'all');
  run = boot(); run(`toggleTema('4')`);
  assert.equal(boot('?fallos=1')('activeTema'), 'all', 'pending errors cover every topic');
});
