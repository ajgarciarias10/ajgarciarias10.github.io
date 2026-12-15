const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
test('la página de preguntas cortas completa una ronda y permite repetirla', () => {
  const html = fs.readFileSync(path.join(root, 'cortas.html'), 'utf8');
  const els = new Map();
  const mk = () => ({ hidden: false, disabled: false, value: '', checked: false, textContent: '', innerHTML: '', dataset: {},
    classList: { add() {}, remove() {}, toggle() {} }, focus() {}, addEventListener() {} });
  [...html.matchAll(/id="([^"]+)"/g)].forEach(m => els.set(m[1], mk()));
  els.get('cortas-cantidad').value = '5';
  const document = { getElementById: id => { if (!els.has(id)) els.set(id, mk()); return els.get(id); }, querySelectorAll: () => [] };
  const store = new Map();
  const ctx = vm.createContext({ document, location: { search: '' }, URLSearchParams, Date, Math, JSON, Set, Map, Event, Number, String,
    localStorage: { getItem: k => store.get(k) || null, setItem: (k, v) => store.set(k, v) } });
  ctx.window = ctx;
  for (const f of ['preguntas-cortas.js', 'cortas-logica.js', 'cortas.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8').replace(/^const (BANCO_CORTAS|TEMAS_CORTAS)/gm, 'var $1'), ctx);
  const run = code => vm.runInContext(code, ctx);
  assert.equal(els.get('cortas-tarjeta').hidden, false);
  const ids = run('[...IPOCortas.data.session.ids]');
  assert.equal(ids.length, 5);
  for (let i = 0; i < 5; i++) {
    els.get('cortas-respuesta').value = run('porId.get(IPOCortas.data.session.ids[IPOCortas.data.session.index]).respuesta');
    run('comprobar()');
    assert.match(els.get('cortas-solucion').innerHTML, /Respuesta modelo/);
    assert.equal(run('evaluacion.sugerida'), 1);
    run(`puntuar(porId.get(IPOCortas.data.session.ids[IPOCortas.data.session.index]), '', 1)`);
    run('render()');
  }
  assert.equal(els.get('cortas-final').hidden, false);
  assert.match(els.get('cortas-final').innerHTML, /10\.0 \/ 10/);
  run('IPOCortas.repetirRonda(PREGUNTAS); render()');
  assert.equal(els.get('cortas-tarjeta').hidden, false);
  assert.equal(els.get('cortas-final').hidden, true);
  assert.equal(run('IPOCortas.data.session.notas.length'), 0);
});
