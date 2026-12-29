'use strict';
/* Adaptado de ipo/tests/cuenta.cjs. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '..', 'cuenta-datos.js'), 'utf8');
const identity = id => ({ sub: id, email: id + '@red.ujaen.es', email_verified: true });
function memory() { const map = new Map(); return { map, getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: k => map.delete(k) }; }
function server() {
  let remote = { revision: '', values: {}, conflict: false }, count = 0, fail = false;
  return { async read() { if (fail) throw Error('offline'); return structuredClone(remote); },
    async write(revision, values) { if (fail) throw Error('offline'); if (revision !== remote.revision) throw Object.assign(Error('conflict'), { conflict: true }); remote = { revision: String(++count), values: { ...values }, conflict: false }; return { revision: remote.revision }; },
    set fail(value) { fail = value; }, get remote() { return remote; } };
}
function account(api, storage = memory()) {
  const context = vm.createContext({ window: {}, setTimeout, clearTimeout }); vm.runInContext(source, context);
  return context.window.crearCuentaDS({ api, storage, domains: ['red.ujaen.es'], schedule: () => 1, cancel() {} });
}
test('sin cuenta, el progreso se queda en el navegador y no se llama a Firebase', async () => {
  const storage = memory(), api = { read() { throw Error('must not read'); }, write() { throw Error('must not write'); } };
  const app = account(api, storage); await app.start(); app.storage.setItem('ds_tests_v1', 'guest');
  assert.equal(storage.getItem('ds_tests_v1'), 'guest'); await app.flush();
});
test('no admite correos sin verificar ni dominios que imitan al permitido', async () => {
  for (const email of ['a@gmail.com', 'a@red.ujaen.es.example.com', 'a@evilred.ujaen.es']) {
    await assert.rejects(account(server()).start({ ...identity('a'), email }));
  }
  await assert.rejects(account(server()).start({ ...identity('a'), email_verified: false }));
});
test('otro dispositivo recupera el progreso antes de dejar leer', async () => {
  const api = server(), a = account(api); assert.throws(() => a.storage.getItem('ds_tests_v1'));
  await a.start(identity('a')); a.storage.setItem('ds_tests_v1', 'answers'); await a.flush();
  const b = account(api); await b.start(identity('a')); assert.equal(b.storage.getItem('ds_tests_v1'), 'answers');
});
test('cuentas separadas en el mismo navegador; al salir se borra la copia', async () => {
  const storage = memory(); storage.setItem('ds_tests_v1', 'guest');
  const a = account(server(), storage); await a.start(identity('a'));
  assert.equal(a.storage.getItem('ds_tests_v1'), null); a.storage.setItem('ds_tests_v1', 'alice'); await a.flush();
  const b = account(server(), storage); await b.start(identity('b')); assert.equal(b.storage.getItem('ds_tests_v1'), null);
  await a.logout(); assert.equal(storage.getItem('ds_cuenta_datos_v1:a'), null); assert.equal(storage.getItem('ds_tests_v1'), 'guest');
});
test('lo hecho sin conexión sobrevive a la recarga y se sube después', async () => {
  const api = server(), storage = memory(), a = account(api, storage); await a.start(identity('a'));
  api.fail = true; a.storage.setItem('ds_examen_v1', 'plan'); await a.flush(); assert.equal(a.dirty, true);
  await assert.rejects(a.logout());
  const restored = account(api, storage); await restored.start(identity('a')); assert.equal(restored.storage.getItem('ds_examen_v1'), 'plan');
  api.fail = false; await restored.flush(); assert.equal(restored.dirty, false); assert.equal(api.remote.values.ds_examen_v1, 'plan');
});
test('dos dispositivos a la vez: el conflicto no pisa lo remoto ni pierde lo local', async () => {
  const api = server(), a = account(api), b = account(api); await a.start(identity('a')); await b.start(identity('a'));
  a.storage.setItem('ds_tests_v1', 'alice'); b.storage.setItem('ds_tests_v1', 'bob'); await a.flush(); await b.flush();
  assert.equal(b.conflict, true); assert.equal(b.snapshot().values.ds_tests_v1, 'bob'); assert.equal(api.remote.values.ds_tests_v1, 'alice');
  assert.throws(() => b.storage.setItem('ds_tests_v1', 'other'));
  await b.restoreCloud(); assert.equal(b.storage.getItem('ds_tests_v1'), 'alice');
});
test('subir el progreso local no borra el original ni sustituye el de la cuenta', async () => {
  const storage = memory(); storage.setItem('ds_tests_v1', 'guest'); const api = server(), a = account(api, storage);
  await a.start(identity('a')); assert.equal(a.storage.getItem('ds_tests_v1'), null); await a.importGuest();
  assert.equal(api.remote.values.ds_tests_v1, 'guest'); assert.equal(storage.getItem('ds_tests_v1'), 'guest'); await assert.rejects(a.importGuest());
});
test('lo que se cambia durante un guardado queda pendiente del siguiente', async () => {
  const api = server(); let release; const realWrite = api.write;
  api.write = async (...args) => { await new Promise(resolve => { release = resolve; }); return realWrite(...args); };
  const a = account(api); await a.start(identity('a')); a.storage.setItem('ds_tests_v1', 'first');
  const pending = a.flush(); a.storage.setItem('ds_tests_v1', 'second'); release(); await pending;
  assert.equal(a.dirty, true); assert.equal(api.remote.values.ds_tests_v1, 'first');
  api.write = realWrite; await a.flush(); assert.equal(api.remote.values.ds_tests_v1, 'second'); assert.equal(a.dirty, false);
});
test('las claves de la cuenta son las del almacén, y ni el documento ni la caché son los de IPO', () => {
  const { DS } = require('./cargar.cjs')([]), a = account(server()), leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  assert.deepEqual([...a.keys].sort(), [...DS.almacen.CLAVES].sort());
  assert.match(leer('cuenta-firebase.js'), /\.doc\('progress-ds'\)/); assert.doesNotMatch(leer('cuenta-firebase.js'), /\.doc\('progress'\)/);
  for (const f of ['cuenta.js', 'cuenta-datos.js', 'cuenta-firebase.js']) assert.doesNotMatch(leer(f), /ipo_|IPOAccount|IPOStorage/);
});
