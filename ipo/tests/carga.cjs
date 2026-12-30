const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'cuenta-datos.js'), 'utf8');
const T = 'ipo_tests_v1', ana = { sub: 'ana', email: 'ana@x.es', email_verified: true };
function memory() { const map = new Map(); return { map, getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: k => map.delete(k) }; }
function server(values = {}, revision = 'r1') {
  const s = { remote: { revision, values }, writes: 0, fail: false,
    async read() { if (s.fail) throw Error('offline'); return structuredClone(s.remote); },
    async write(_, next, { revision: r, accepted }) {
      if (!accepted.includes(s.remote.revision)) throw Object.assign(Error('conflict'), { conflict: true });
      s.writes++; s.remote = { revision: r, values: { ...next } }; return { revision: r };
    } };
  return s;
}
function account(api, storage, interacted = () => true) {
  const context = vm.createContext({ window: {} }); vm.runInContext(source, context);
  return context.window.crearCuentaIPO({ api, storage, interacted, domains: ['*'], schedule: () => 1, cancel() {} });
}
async function visited(api) { const storage = memory(); await account(api, storage).start(ana); return storage; }

test('a known account reads its local copy before contacting the network', async () => {
  const api = server({ [T]: 'uno' }), storage = await visited(api);
  api.read = () => { throw Error('must not read yet'); };
  const a = account(api, storage);
  assert.equal(a.startCached(ana), true);
  assert.equal(a.storage.getItem(T), 'uno');
});
test('without a local copy there is nothing to show, and start() is still possible', async () => {
  const a = account(server({ [T]: 'uno' }), memory());
  assert.equal(a.startCached(ana), false);
  assert.throws(() => a.storage.getItem(T));
  await a.start(ana); assert.equal(a.storage.getItem(T), 'uno');
});
test('nothing is sent until the session is verified, and then it is', async () => {
  const api = server({ [T]: 'uno' }), a = account(api, await visited(api));
  a.startCached(ana); a.storage.setItem(T, 'dos'); await a.flush();
  assert.equal(api.writes, 0);
  assert.equal(await a.verify(ana), 'ok'); await a.flush();
  assert.equal(api.remote.values[T], 'dos'); assert.equal(a.dirty, false);
});
test('another account or an expired session asks for a reload and sends nothing', async () => {
  for (const real of [null, { ...ana, sub: 'bob' }]) {
    const api = server({ [T]: 'uno' }), a = account(api, await visited(api));
    a.startCached(ana); a.storage.setItem(T, 'dos');
    assert.equal(await a.verify(real), 'reload'); await a.flush();
    assert.equal(api.writes, 0);
  }
});
test('newer progress from another device replaces the copy when only the page has written', async () => {
  const api = server({ [T]: 'uno' }), storage = await visited(api), a = account(api, storage, () => false);
  api.remote = { revision: 'r2', values: { [T]: 'movil' } };
  a.startCached(ana); a.storage.setItem(T, 'sesión creada al abrir');
  assert.equal(await a.verify(ana), 'reload');
  const next = account(api, storage); next.startCached(ana);
  assert.equal(next.storage.getItem(T), 'movil');
  assert.equal(await next.verify(ana), 'ok'); // no vuelve a recargar
});
test('newer progress from another device never discards an answer: it is a conflict', async () => {
  const api = server({ [T]: 'uno' }), a = account(api, await visited(api));
  api.remote = { revision: 'r2', values: { [T]: 'movil' } };
  a.startCached(ana); a.storage.setItem(T, 'respuesta');
  assert.equal(await a.verify(ana), 'ok');
  assert.equal(a.conflict, true); assert.equal(a.snapshot().values[T], 'respuesta'); assert.equal(api.remote.values[T], 'movil');
});
test('changes pending from an earlier visit are a conflict too, even if untouched now', async () => {
  const api = server({ [T]: 'uno' }), storage = await visited(api), old = account(api, storage);
  await old.start(ana); old.storage.setItem(T, 'pendiente');
  api.remote = { revision: 'r2', values: { [T]: 'movil' } };
  const a = account(api, storage, () => false); a.startCached(ana);
  assert.equal(await a.verify(ana), 'ok'); assert.equal(a.conflict, true);
  assert.equal(a.snapshot().values[T], 'pendiente');
});
test('offline: keep studying with the copy and synchronise later', async () => {
  const api = server({ [T]: 'uno' }), a = account(api, await visited(api));
  api.fail = true; a.startCached(ana); a.storage.setItem(T, 'dos');
  assert.equal(await a.verify(ana), 'ok'); assert.match(a.status, /Sin conexión/);
  api.fail = false; await a.flush(); assert.equal(api.remote.values[T], 'dos');
});
test('study scripts stop at the first one that fails to load', async () => {
  // Con un banco a medias, el test guardado perdería preguntas.
  const seen = [], place = file => ({ dataset: { ipoScript: file }, after(s) { seen.push(file); file === 'roto.js' ? s.onerror() : s.onload(); } });
  const list = ['curso.js', 'roto.js', 'test.js'].map(place), links = [];
  const ctx = vm.createContext({ setTimeout, clearTimeout, window: { IPOAccountReady: Promise.resolve(), IPOAccount: {} },
    document: { head: { append: l => links.push(l.href) }, querySelectorAll: () => list, createElement: () => ({ setAttribute() {} }), querySelector: () => ({ after() {} }) } });
  vm.runInContext(fs.readFileSync(path.join(root, 'cuenta-arranque.js'), 'utf8'), ctx);
  assert.deepEqual(links, ['curso.js', 'roto.js', 'test.js']); // descarga a la vez
  await new Promise(r => setImmediate(r)); assert.deepEqual(seen, ['curso.js', 'roto.js']);
});
test('no page blocks painting on the Google SDK, and account scripts run before it', () => {
  for (const f of fs.readdirSync(root).filter(f => f.endsWith('.html'))) {
    const html = fs.readFileSync(path.join(root, f), 'utf8');
    if (!html.includes('cuenta.js')) continue;
    assert.ok(!/<script src="https:\/\/www\.gstatic/.test(html), f);
    assert.ok(html.indexOf('src="cuenta.js"') < html.indexOf('firebase-app-compat'), f);
    assert.ok(html.indexOf('firebase-firestore-compat') < html.indexOf('cuenta-firebase.js'), f);
    assert.equal(html.includes('data-ipo-script'), html.includes('cuenta-arranque.js'), f);
  }
});
