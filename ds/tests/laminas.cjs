'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process'), cargar = require('./cargar.cjs');
const { ctx, DS } = cargar([]);
Object.assign(ctx, { DataView, Uint8Array, Blob, document: { querySelector: () => null, getElementById: () => null } });
// Sin IndexedDB la página debe seguir: solo se prueba la lectura del archivo.
ctx.MutationObserver = class { observe() {} }; ctx.document.addEventListener = () => {}; ctx.document.querySelector = () => ({ querySelectorAll: () => [] });
require('node:vm').runInContext(fs.readFileSync(path.join(cargar.dir, 'laminas.js'), 'utf8'), ctx);
const paquete = (indice, cuerpo = 'abcdef', firma = 'DSFOTOS1') => { const c = Buffer.from(JSON.stringify({ indice })), n = Buffer.alloc(4); n.writeUInt32LE(c.length); return new Blob([Buffer.concat([Buffer.from(firma), n, c, Buffer.from(cuerpo)])]); };
test('lee un paquete de láminas y recorta cada imagen', async () => {
  const r = await DS.laminas.leerArchivo(paquete([['T2.1:22', 0, 2], ['P2.5:9', 2, 4]]));
  assert.deepEqual(r.map(x => x[0]).join(), 'T2.1:22,P2.5:9'); assert.equal(await r[1][1].text(), 'cdef');
});
test('rechaza lo que no es un paquete, páginas que no existen y tamaños que no cuadran', async () => {
  for (const [n, b] of Object.entries({ vacio: new Blob([]), firma: paquete([['T2.1:22', 0, 2]], 'abcdef', 'OTRACOSA'), sinIndice: paquete([]), pagina: paquete([['T2.1:999', 0, 2]]), tamano: paquete([['T2.1:22', 0, 99]]), negativo: paquete([['T2.1:22', -1, 2]]) }))
    await assert.rejects(DS.laminas.leerArchivo(b), /no es un paquete/, n);
});
test('en el repositorio no hay diapositivas ni PDF', () => {
  const f = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '.'], { cwd: cargar.dir, encoding: 'utf8' }).split('\n');
  assert.deepEqual(f.filter(x => /\.(pdf|dsfotos|webp|png|jpe?g)$/i.test(x)), []);
});
