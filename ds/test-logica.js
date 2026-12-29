'use strict';
/* Tests, sin DOM. En los datos la opción correcta es siempre la primera (índice 0); aquí se baraja. */
DS.test = (() => {
  const KEY = 'ds_tests_v1', datos = () => DS.almacen.leer(KEY), guardar = () => DS.almacen.guardar(KEY);
  const TODOS = 'todos';
  const deTema = (banco, tema) => tema === TODOS ? banco : banco.filter(q => q.t === tema);
  const fallos = (banco, tema = TODOS) => deTema(banco, tema).filter(q => datos().respuestas[q.id]?.ok === false);
  const acertadas = (banco, tema) => deTema(banco, tema).filter(q => datos().respuestas[q.id]?.ok).length;
  /* Primero lo no visto, luego lo fallado y al final lo acertado. */
  function elegir(banco, { tema = TODOS, cantidad = 15, soloFallos = false } = {}, azar = Math.random) {
    const r = datos().respuestas, peso = q => !r[q.id] ? 0 : r[q.id].ok ? 2 : 1;
    const lista = DS.mezclar(soloFallos ? fallos(banco, tema) : deTema(banco, tema), azar).sort((a, b) => peso(a) - peso(b));
    return DS.mezclar(cantidad ? lista.slice(0, cantidad) : lista, azar);
  }
  const preparar = (q, azar) => ({ id: q.id, orden: DS.mezclar([0, 1, 2], azar), r: null });
  function empezar(banco, filtro, azar) {
    datos().sesion = { filtro, items: elegir(banco, filtro, azar).map(q => preparar(q, azar)) };
    guardar();
    return datos().sesion;
  }
  function repetir(ids, filtro, azar) { datos().sesion = { filtro, items: DS.mezclar(ids, azar).map(id => preparar({ id }, azar)) }; guardar(); return datos().sesion; }
  /* Apunta una respuesta en el progreso, venga de un test, una lección o un simulacro. */
  function apuntar(q, ok) {
    const a = datos().respuestas[q.id] || { n: 0, bien: 0 };
    datos().respuestas[q.id] = { ok, n: a.n + 1, bien: a.bien + (ok ? 1 : 0), at: Date.now(), t: q.t };
  }
  function responder(q, i, opcion) {
    const item = datos().sesion.items[i];
    if (item.r !== null) return;
    item.r = opcion; apuntar(q, opcion === 0); guardar();
  }
  function terminar() {
    const s = datos().sesion, ok = s.items.filter(x => x.r === 0).length;
    const res = { at: Date.now(), tema: s.filtro.tema, soloFallos: Boolean(s.filtro.soloFallos), total: s.items.length, ok };
    datos().historial = [res, ...datos().historial].slice(0, 100); datos().sesion = null; guardar();
    return { ...res, items: s.items };
  }
  function abandonar() { datos().sesion = null; guardar(); }
  return { TODOS, datos, guardar, deTema, fallos, acertadas, elegir, preparar, empezar, repetir, apuntar, responder, terminar, abandonar };
})();
