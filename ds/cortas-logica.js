'use strict';
/* Preguntas cortas, sin DOM. La persona marca las ideas clave que ha escrito y eso sugiere la nota. */
DS.cortas = (() => {
  const KEY = 'ds_cortas_v1', datos = () => DS.almacen.leer(KEY), guardar = () => DS.almacen.guardar(KEY);
  const NOTAS = [0, 0.25, 0.5, 0.75, 1];
  const sugerida = (marcadas, total) => total ? Math.round(marcadas / total * 4) / 4 : 0;
  function empezar(banco, { tema = 'todos', cantidad = 5, soloFallos = false, id = null } = {}, azar = Math.random) {
    const r = datos().respuestas, peso = q => r[q.id] ? r[q.id].nota : -1;
    const pool = id ? banco.filter(q => q.id === id) : banco.filter(q => (tema === 'todos' || q.t === tema) && (!soloFallos || (r[q.id] && r[q.id].nota < 0.75)));
    const ids = DS.mezclar(pool, azar).sort((a, b) => peso(a) - peso(b)).slice(0, cantidad || pool.length).map(q => q.id);
    datos().sesion = ids.length ? { filtro: { tema, cantidad, soloFallos }, items: ids.map(x => ({ id: x, texto: '', nota: null })) } : null;
    guardar();
    return datos().sesion;
  }
  function escribir(i, texto) { datos().sesion.items[i].texto = texto; guardar(); }
  function apuntar(q, nota) { datos().respuestas[q.id] = { nota, at: Date.now(), t: q.t, n: (datos().respuestas[q.id]?.n || 0) + 1 }; }
  function puntuar(q, i, nota) { datos().sesion.items[i].nota = nota; apuntar(q, nota); guardar(); }
  function terminar() {
    const s = datos().sesion, puntos = s.items.reduce((n, x) => n + (x.nota || 0), 0), res = { at: Date.now(), tema: s.filtro.tema, total: s.items.length, puntos };
    datos().historial = [res, ...datos().historial].slice(0, 100); datos().sesion = null; guardar();
    return { ...res, items: s.items };
  }
  function abandonar() { datos().sesion = null; guardar(); }
  return { NOTAS, datos, guardar, sugerida, empezar, escribir, apuntar, puntuar, terminar, abandonar };
})();
