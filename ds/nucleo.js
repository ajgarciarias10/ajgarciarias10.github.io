'use strict';
/* Utilidades sin DOM. */
Object.assign(DS, {
  esc: t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  mezclar(lista, azar = Math.random) {
    const a = [...lista];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  },
  iso: d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
  hoy: () => DS.iso(new Date()),
  sumar(iso, dias) { const [a, m, d] = iso.split('-').map(Number); return DS.iso(new Date(a, m - 1, d + dias)); },
  diasHasta(iso, desde = DS.hoy()) { const n = s => { const [a, m, d] = s.split('-').map(Number); return Date.UTC(a, m - 1, d); }; return Math.round((n(iso) - n(desde)) / 864e5); },
  num: (n, dec = 2) => Number(n).toLocaleString('es-ES', { maximumFractionDigits: dec }),
  plural: (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`
});
