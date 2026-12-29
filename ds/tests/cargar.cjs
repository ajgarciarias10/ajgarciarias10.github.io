'use strict';
/* Carga los scripts del sitio en un contexto aislado, con un almacenamiento de mentira. */
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const dir = path.join(__dirname, '..');
module.exports = (ficheros, inicial = {}) => {
  const datos = new Map(Object.entries(inicial)), avisos = [];
  const localStorage = { getItem: k => datos.has(k) ? datos.get(k) : null, setItem: (k, v) => { if (localStorage.lleno) { const e = new Error('lleno'); e.name = 'QuotaExceededError'; throw e; } datos.set(k, String(v)); }, removeItem: k => datos.delete(k) };
  const ctx = vm.createContext({ localStorage, console, Date, Math, crypto: globalThis.crypto, setTimeout, clearTimeout, CustomEvent: class { constructor(t, o) { this.detail = o.detail; } } });
  ctx.window = ctx; ctx.dispatchEvent = e => avisos.push(e.detail);
  for (const f of ['curso.js', 'nucleo.js', 'almacen.js', ...ficheros]) if (fs.existsSync(path.join(dir, f))) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f }); else throw new Error(`Falta ${f}`);
  return { ctx, DS: ctx.DS, datos, avisos, localStorage };
};
module.exports.dir = dir;
module.exports.plano = x => JSON.parse(JSON.stringify(x));
