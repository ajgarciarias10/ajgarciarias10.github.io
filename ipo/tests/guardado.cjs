const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const load = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const KEY = 'ipo_tests_v1', CACHE = 'ipo_cuenta_datos_v1:a';
const identity = { sub: 'a', email: 'a@red.ujaen.es', email_verified: true };
function memory() { const map = new Map(); return { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: k => map.delete(k) }; }
// Misma comparación de revisiones que la transacción de cuenta-firebase.js.
function server() {
  const api = { remote: { revision: '', values: {} }, count: 0, loseResponse: false, error: null,
    async read() { return structuredClone(api.remote); },
    async write(expected, values, { revision = `r${++api.count}`, accepted = [expected] } = {}) {
      if (api.error) throw api.error;
      if (!accepted.includes(api.remote.revision)) throw Object.assign(Error('conflict'), { conflict: true });
      api.remote = { revision, values: { ...values } };
      if (api.loseResponse) return new Promise(() => {}); // la página se cierra antes de leerla
      return { revision };
    } };
  return api;
}
function account(api, storage, delays = []) {
  const context = vm.createContext({ window: {} }); vm.runInContext(load('cuenta-datos.js'), context);
  return context.window.crearCuentaIPO({ api, storage, domains: ['*'], schedule: (_, ms) => delays.push(ms), cancel() {} });
}
const tick = () => new Promise(resolve => setImmediate(resolve));

test('leaving the page during a save does not create a false conflict', async () => {
  const api = server(), storage = memory(), a = account(api, storage); await a.start(identity);
  api.loseResponse = true; a.storage.setItem(KEY, 'one'); void a.flush(); await tick();
  a.storage.setItem(KEY, 'two');
  api.loseResponse = false;
  const b = account(api, storage); await b.start(identity);
  assert.equal(b.conflict, false); assert.equal(b.storage.getItem(KEY), 'two');
  await b.flush(); assert.equal(b.dirty, false); assert.equal(api.remote.values[KEY], 'two');
});
test('a save that lands after the next page has loaded is recognised as our own', async () => {
  const api = server(), storage = memory(), a = account(api, storage); await a.start(identity);
  let land; const real = api.write;
  api.write = (...args) => new Promise(() => { land = () => real(...args); });
  a.storage.setItem(KEY, 'one'); void a.flush(); await tick(); api.write = real;
  const b = account(api, storage); await b.start(identity); await land();
  b.storage.setItem(KEY, 'two'); await b.flush();
  assert.equal(b.conflict, false); assert.equal(api.remote.values[KEY], 'two');
});
test('another device writing after our lost save is still a conflict', async () => {
  const api = server(), storage = memory(), a = account(api, storage); await a.start(identity);
  api.loseResponse = true; a.storage.setItem(KEY, 'one'); void a.flush(); await tick(); a.storage.setItem(KEY, 'two');
  api.loseResponse = false; api.remote = { revision: 'other', values: { [KEY]: 'other' } };
  const b = account(api, storage); await b.start(identity);
  assert.equal(b.conflict, true); assert.equal(api.remote.values[KEY], 'other');
});
test('an old tab cannot overwrite newer progress of the same account', async () => {
  const api = server(), storage = memory(), a = account(api, storage), b = account(api, storage);
  await a.start(identity); await b.start(identity);
  a.storage.setItem(KEY, 'new'); await a.flush();
  assert.throws(() => b.storage.setItem(KEY, 'old')); assert.equal(b.stale, true);
  assert.equal(JSON.parse(storage.getItem(CACHE)).values[KEY], 'new');
});
test('an old tab cannot overwrite newer progress without an account', async () => {
  const storage = memory(), a = account(server(), storage), b = account(server(), storage);
  await a.start(); await b.start(); a.storage.getItem(KEY); b.storage.getItem(KEY);
  a.storage.setItem(KEY, 'one'); a.storage.setItem(KEY, 'two');
  assert.throws(() => b.storage.setItem(KEY, 'old')); assert.equal(storage.getItem(KEY), 'two');
});
test('a failed save is retried with increasing delays, but not when Firebase rejects it', async () => {
  const api = server(), delays = [], a = account(api, memory(), delays); await a.start(identity);
  a.storage.setItem(KEY, 'x'); delays.length = 0; api.error = Error('offline');
  await a.flush(); await a.flush(); assert.deepEqual(delays, [5000, 15000]);
  api.error = Object.assign(Error('no'), { code: 'permission-denied' }); delays.length = 0;
  await a.flush(); assert.deepEqual(delays, []); assert.match(a.status, /permission-denied/); assert.equal(a.dirty, true);
});
test('the backup without an account contains the progress', async () => {
  const a = account(server(), memory()); await a.start(); a.storage.setItem(KEY, 'guest');
  assert.equal(a.snapshot().values[KEY], 'guest');
});

function study() {
  const storage = memory();
  const context = vm.createContext({ Date, Math, JSON, Set, Event, TextEncoder, localStorage: storage, window: { dispatchEvent() {} } });
  for (const file of ['curso.js', 'progreso.js']) vm.runInContext(load(file), context);
  return { storage, app: context.window.IPOStudy };
}
const pool = [1, 2].map(n => ({ tema: 1, enunciado: `q${n}`, opciones: [{ correcta: true }, { correcta: false }] }));
test('saving the same test repeatedly does not duplicate it in the history', () => {
  const { app } = study(), s = app.session('k', pool);
  const answer = () => app.answer(s, pool.find(q => app.identity(q) === s.ids[s.index]), 0);
  answer(); app.saveCurrentTest(s); app.saveCurrentTest(s); assert.equal(app.data.history.length, 1);
  s.index = 1; answer(); app.saveCurrentTest(s); app.saveCurrentTest(s);
  assert.equal(app.data.history.filter(h => h.completado).length, 1);
});
test('progress stays below the Firestore limit and keeps every result', () => {
  const { app, storage } = study(), ids = Array.from({ length: 40 }, (_, i) => `${i}`.padEnd(150, 'ñ'));
  app.data.history = Array.from({ length: 200 }, (_, i) => ({ id: `t${i}`, nota: 7, ids, responses: [1] }));
  app.save();
  const saved = storage.getItem(KEY), history = JSON.parse(saved).history;
  assert.ok(Buffer.byteLength(saved) < 1000000); assert.equal(history.length, 200);
  assert.ok(history.every(h => h.nota === 7)); assert.ok(history[0].ids); assert.equal(history[199].ids, undefined);
});
