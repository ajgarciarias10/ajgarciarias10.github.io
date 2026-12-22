const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');

test('answering marks the existing options instead of rebuilding them', () => {
  const html = fs.readFileSync(path.join(root, 'tema-1.html'), 'utf8');
  const element = () => ({ classList: { names: new Set(), add(n) { this.names.add(n); }, remove() {}, toggle() {} },
    focus() {}, before() {}, after() {}, setAttribute() {}, insertAdjacentHTML() {}, textContent: '', innerHTML: '',
    children: [], hidden: false, parentElement: { classList: { toggle() {} } }, querySelector() { return element(); } });
  const elements = new Map([...html.matchAll(/id="([^"]+)"/g)].map(m => [m[1], element()]));
  let builds = 0;
  const options = elements.get('gen-options');
  Object.defineProperty(options, 'innerHTML', { set(markup) {
    builds++; options.children = Array.from({ length: markup.split('<label').length - 1 }, element);
  } });
  const document = { documentElement: { dataset: { tema: '1' } }, getElementById: id => elements.get(id) || null,
    querySelector: element, querySelectorAll: () => [], createElement: element, activeElement: { tagName: 'BODY' } };
  const store = new Map();
  const context = vm.createContext({ document, location: { search: '' }, URLSearchParams, Date, Math, JSON, Set, Event,
    localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) } });
  context.window = context; context.addEventListener = () => {}; context.dispatchEvent = () => {};
  for (const file of ['preguntas.js', 'curso.js', 'progreso.js', 'test.js']) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context);
  assert.equal(builds, 1);
  vm.runInContext('handleAnswer(currentQuestion.opciones.findIndex(o => !o.correcta))', context);
  assert.equal(builds, 1);
  const marks = options.children.flatMap(o => [...o.classList.names]);
  assert.ok(marks.includes('wrong-choice') && marks.includes('revealed-correct'));
  vm.runInContext('nextRandomQuestion()', context);
  assert.equal(builds, 2);
  assert.ok(options.children.every(o => !o.classList.names.size));
});
