'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), cargar = require('./cargar.cjs');
const LOGICA = ['preguntas-banco.js', 'cortas-datos.js', 'test-logica.js', 'cortas-logica.js', 'examen-logica.js'], { plano } = cargar;

test('nota del test: +0,2 por acierto, −0,1 por fallo, 0 en blanco y nunca negativa', () => {
  const { DS } = cargar(LOGICA), n = (ok, mal, b) => DS.examen.notaTest([...Array(ok).fill(0), ...Array(mal).fill(2), ...Array(b).fill(null)]);
  assert.equal(n(15, 0, 0).nota, 3); assert.equal(n(10, 5, 0).nota, 1.5); assert.equal(n(10, 3, 2).nota, 1.7);
  assert.equal(n(0, 0, 15).nota, 0); assert.equal(n(1, 14, 0).nota, 0);
  assert.deepEqual(plano(n(7, 3, 5)), { ok: 7, mal: 3, blanco: 5, nota: 1.1 });
});
test('un problema sin justificar vale 0', () => {
  const { DS } = cargar(LOGICA), p = { puntos: 2, criterios: [[0.5, 'a'], [1, 'b'], [0.5, 'c']] };
  assert.equal(DS.examen.notaProblema(p, [0, 1], true), 1.5); assert.equal(DS.examen.notaProblema(p, [0, 1, 2], false), 0);
});
test('el simulacro tiene 15 de test con todos los temas, 2 cortas de temas distintos y su nota suma 10', () => {
  const { ctx, DS } = cargar(LOGICA), P = [2, 2, 1].map((puntos, i) => ({ id: `p${i}`, puntos, criterios: [[puntos, 'todo']] }));
  for (let v = 0; v < 30; v++) {
    const a = DS.examen.nuevo({ banco: ctx.DS_TEST, cortas: ctx.DS_CORTAS, enunciados: [{ id: 'e', simulacro: ['p0', 'p1', 'p2'] }] });
    assert.equal(a.minutos, 120); assert.equal(new Set(a.test.map(x => x.id)).size, 15);
    const temas = new Set(a.test.map(x => ctx.DS_TEST.find(q => q.id === x.id).t)); DS.IDS.forEach(t => assert.ok(temas.has(t), t));
    assert.equal(new Set(a.cortas.map(x => ctx.DS_CORTAS.find(q => q.id === x.id).t)).size, 2);
    a.test.forEach(x => { x.r = 0; }); a.cortas.forEach(x => { x.nota = 1; }); a.problemas.forEach(x => { x.hechos = [0]; x.justificado = true; });
    const r = DS.examen.resumen(a, id => P.find(p => p.id === id));
    assert.equal(r.total, 10); assert.equal(r.max, 10); assert.equal(r.notaProblemas, 5);
  }
});
test('entregar apunta las respuestas una sola vez y deja fuera las que están en blanco', () => {
  const { ctx, DS } = cargar(LOGICA), a = DS.examen.nuevo({ banco: ctx.DS_TEST, cortas: ctx.DS_CORTAS });
  assert.equal(a.minutos, 20); a.test[0].r = 0; a.test[1].r = 1;
  DS.examen.entregar(ctx.DS_TEST); DS.examen.entregar(ctx.DS_TEST);
  const r = DS.test.datos().respuestas; assert.equal(Object.keys(r).length, 2); assert.equal(r[a.test[0].id].n, 1); assert.equal(r[a.test[1].id].ok, false);
});
test('el test da prioridad a lo no visto y «solo falladas» se vacía al acertarlas', () => {
  const { ctx, DS } = cargar(LOGICA), T = DS.test, banco = ctx.DS_TEST.filter(q => q.t === 'T1.1');
  let s = T.empezar(banco, { tema: 'T1.1', cantidad: 5 }); const vistas = s.items.map(x => x.id);
  s.items.forEach((x, i) => T.responder(banco.find(q => q.id === x.id), i, i ? 0 : 2)); T.responder(banco.find(q => q.id === vistas[0]), 0, 0);
  assert.equal(T.terminar().ok, 4); assert.equal(T.fallos(banco).length, 1, 'no se puede cambiar una respuesta');
  s = T.empezar(banco, { tema: 'T1.1', cantidad: 10 }); assert.ok(s.items.every(x => !vistas.includes(x.id)));
  s = T.empezar(banco, { tema: 'T1.1', soloFallos: true }); assert.equal(s.items.length, 1);
  T.responder(banco.find(q => q.id === s.items[0].id), 0, 0); T.terminar(); assert.equal(T.fallos(banco).length, 0);
});
test('exportar e importar no pierde datos', () => {
  const a = cargar(LOGICA); a.DS.test.empezar(a.ctx.DS_TEST, { tema: 'todos', cantidad: 3 }); a.DS.test.responder(a.ctx.DS_TEST[0], 0, 0);
  a.DS.cortas.apuntar(a.ctx.DS_CORTAS[0], 0.5); a.DS.cortas.guardar(); a.DS.examen.nuevo({ banco: a.ctx.DS_TEST, cortas: a.ctx.DS_CORTAS });
  const copia = JSON.parse(JSON.stringify(a.DS.almacen.exportar())), b = cargar(LOGICA, { ds_memoria_v1: '{"version":1,"tarjetas":{"x":{}}}', ipo_tests_v1: 'mio' });
  b.DS.almacen.importar(copia);
  assert.deepEqual(plano(b.DS.almacen.exportar().datos), copia.datos); assert.equal(b.datos.get('ipo_tests_v1'), 'mio');
});
test('importar rechaza copias ajenas y, si no caben, deja lo que había', () => {
  const { DS, datos, localStorage } = cargar(LOGICA, { ds_tests_v1: '{"version":1,"respuestas":{},"sesion":null,"historial":[]}' }), antes = datos.get('ds_tests_v1');
  for (const mala of [null, {}, { app: 'ds-study-lab', version: 1, datos: { ipo_tests_v1: { version: 1 } } }, { app: 'ds-study-lab', version: 1, datos: { ds_tests_v1: [] } }]) assert.throws(() => DS.almacen.importar(mala));
  const set = localStorage.setItem; let n = 0; localStorage.setItem = (k, v) => { if (++n === 2) throw new Error('lleno'); set(k, v); };
  assert.throws(() => DS.almacen.importar({ app: 'ds-study-lab', version: 1, datos: { ds_tests_v1: { version: 1, historial: [1] }, ds_cortas_v1: { version: 1 } } }), /sigue como estaba/);
  assert.equal(datos.get('ds_tests_v1'), antes); assert.equal(datos.has('ds_cortas_v1'), false);
});
test('si el guardado falla, avisa; si lo guardado está dañado, no lo pisa', () => {
  const a = cargar(LOGICA); a.localStorage.lleno = true; assert.equal(a.DS.test.guardar(), false); assert.match(a.avisos.at(-1), /No se ha podido guardar/);
  const b = cargar(LOGICA, { ds_tests_v1: '{roto' }); b.DS.test.apuntar(b.ctx.DS_TEST[0], true); assert.equal(b.DS.test.guardar(), false);
  assert.equal(b.datos.get('ds_tests_v1'), '{roto'); assert.ok(b.avisos.length);
});
test('ninguna clave de guardado empieza por ipo_ y el código no las nombra', () => {
  const { DS } = cargar(LOGICA); assert.ok(DS.almacen.CLAVES.every(k => k.startsWith('ds_')));
  for (const f of fs.readdirSync(cargar.dir).filter(f => /\.(js|html)$/.test(f))) {
    const s = fs.readFileSync(path.join(cargar.dir, f), 'utf8');
    assert.ok(!/['"`]ipo_/.test(s), `${f} usa una clave de IPO`);
    for (const [, k] of s.matchAll(/localStorage\.(?:get|set|remove)Item\(\s*'([^']+)'/g)) assert.ok(k === 'theme' || k.startsWith('ds_'), `${f}: ${k}`);
  }
});
test('todas las páginas enlazan ficheros que existen', () => {
  for (const f of fs.readdirSync(cargar.dir).filter(f => /\.(html|js)$/.test(f))) {
    const s = fs.readFileSync(path.join(cargar.dir, f), 'utf8');
    for (const [, r] of s.matchAll(/(?:src|href|data-ds)="([\w./-]+\.(?:js|css|html))["?]/g)) assert.ok(fs.existsSync(path.join(cargar.dir, r)), `${f} → ${r}`);
    for (const [, r] of s.matchAll(/'([a-z]+\.html)[?']/g)) if (f !== 'academia-logica.js') assert.ok(fs.existsSync(path.join(cargar.dir, r)), `${f} → ${r}`);
  }
});
test('repetición espaciada: 1, 3, 7, 14 y 30 días', () => {
  const { ctx, DS } = cargar(['tarjetas-datos.js', 'rapidas-datos.js', 'repaso-logica.js']), R = DS.repaso, id = `T1.1|${ctx.DS_TARJETAS['T1.1'][0][0]}`, de = () => R.datos().tarjetas[id];
  let hoy = '2026-12-30'; const saltos = [];
  for (let i = 0; i < 6; i++) { R.puntuar(id, 2, hoy); saltos.push(DS.diasHasta(de().toca, hoy)); hoy = de().toca; }
  assert.deepEqual(saltos, [1, 3, 7, 14, 30, 30]);
  const antes = { ...de() }; R.puntuar(id, 2, DS.sumar(antes.toca, -1)); assert.equal(de().toca, antes.toca, 'repetir antes de tiempo no la sube');
  R.puntuar(id, 1, hoy); assert.equal(de().toca, DS.sumar(hoy, 1)); R.puntuar(id, 0, hoy); assert.equal(de().toca, hoy);
  assert.equal(R.estado(['T1.1'], hoy).pendientes.length, 1); assert.equal(DS.sumar('2026-12-31', 1), '2027-01-01');
});
test('las tarjetas nuevas se dosifican y lo rápido fallado sale primero', () => {
  const { DS } = cargar(['tarjetas-datos.js', 'rapidas-datos.js', 'repaso-logica.js']), R = DS.repaso, hoy = '2027-01-02';
  R.tarjetas(['T1.1']).slice(0, 4).forEach(c => R.puntuar(c.id, 2, hoy)); assert.equal(R.estado(DS.IDS, hoy).nuevas.length, R.NUEVAS - 4); assert.equal(R.estado(DS.IDS, '2027-01-03').nuevas.length, R.NUEVAS);
  const q = R.rapidas('vf', ['T2.1']); R.responder(q[3].id, false); R.responder(q[4].id, true);
  const despues = R.rapidas('vf', ['T2.1']); assert.equal(despues[0].id, q[3].id); assert.equal(despues.at(-1).id, q[4].id);
  assert.ok(R.rapidas('huecos', DS.IDS_TODOS).every(x => x.opciones.filter(o => o.ok).length === 1));
});
test('simulacro completo con los enunciados reales: 5 de teoría y 5 de problemas', () => {
  const { ctx, DS } = cargar(['preguntas-banco.js', 'cortas-datos.js', 'problemas-datos.js', 'test-logica.js', 'examen-logica.js']), X = DS.examen, problema = id => ctx.DS_PROBLEMAS.find(p => p.id === id);
  for (const e of ctx.DS_ENUNCIADOS) {
    const a = X.nuevo({ banco: ctx.DS_TEST, cortas: ctx.DS_CORTAS, enunciados: [e], completo: true });
    assert.equal(a.minutos, 120); a.test.forEach(x => { x.r = 0; }); a.cortas.forEach(x => { x.nota = 1; }); a.problemas.forEach(x => { x.hechos = problema(x.id).criterios.map((_, i) => i); x.justificado = true; });
    let r = X.resumen(a, problema); assert.equal(r.total, 10); assert.equal(r.max, 10);
    a.problemas[0].justificado = false; r = X.resumen(a, problema); assert.equal(r.total, 8, 'sin justificar no puntúa');
  }
});
test('un caso práctico entra en Hoy cuando sus temas están leídos, y sale al terminarlo', () => {
  const { ctx, DS } = cargar(['preguntas-banco.js', 'preguntas-extra.js', 'cortas-datos.js', 'lecciones-datos.js', 'casos-datos.js', 'academia-logica.js']), hay = () => DS.academia.hoy().lista.find(x => x.titulo.startsWith('Caso práctico'));
  assert.equal(hay(), undefined);
  DS.almacen.leer('ds_lecciones_v1').temas['T1.2'] = { paso: ctx.DS_LECCIONES['T1.2'].length, vistos: [], hecha: true };
  assert.equal(hay().href, 'casos.html?id=gimnasio');
  DS.almacen.leer('ds_casos_v1').casos.gimnasio = { hecho: true, paso: 6 }; assert.equal(hay(), undefined);
  DS.almacen.leer('ds_casos_v1').casos.cine = { hecho: false, paso: 2 }; assert.equal(hay().href, 'casos.html?id=cine', 'lo empezado va primero');
});
test('si una lección crece, deja de contar como terminada hasta ver lo nuevo', () => {
  const { ctx, DS } = cargar(['preguntas-banco.js', 'preguntas-extra.js', 'cortas-datos.js', 'lecciones-datos.js', 'academia-logica.js']), n = ctx.DS_LECCIONES['T2.1'].length;
  DS.almacen.leer('ds_lecciones_v1').temas['T2.1'] = { paso: n - 1, hecha: true, vistos: [] };
  const l = DS.academia.pasos('T2.1')[0]; assert.equal(l.hecho, false); assert.equal(l.detalle, `${n - 1} de ${n} apartados`);
});
