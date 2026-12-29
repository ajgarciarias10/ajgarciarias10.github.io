'use strict';
/* Repetición espaciada, sin DOM: 1, 3, 7, 14 y 30 días. Olvidar una tarjeta la devuelve a hoy. */
DS.repaso = (() => {
  const KEY = 'ds_memoria_v1', INTERVALOS = [0, 1, 3, 7, 14, 30], NUEVAS = 10, DOMINADA = 4;
  const datos = () => DS.almacen.leer(KEY), guardar = () => DS.almacen.guardar(KEY);
  const tarjetas = temas => temas.flatMap(t => (DS_TARJETAS[t] || []).map(([q, r, p]) => ({ id: `${t}|${q}`, t, q, r, p })));
  /* nota: 0 no la sabía, 1 dudé, 2 la sabía. */
  function siguiente(c, nota, hoy) {
    const caja = c?.caja ?? 0;
    if (nota === 0) return { caja: 0, toca: hoy };
    if (nota === 1) return { caja: Math.max(1, caja - 1), toca: DS.sumar(hoy, 1) };
    if (c && c.toca > hoy) return { caja, toca: c.toca }; // repetirla antes de tiempo no la hace más sólida
    const n = Math.min(caja + 1, INTERVALOS.length - 1);
    return { caja: n, toca: DS.sumar(hoy, INTERVALOS[n]) };
  }
  function puntuar(id, nota, hoy = DS.hoy()) {
    const c = datos().tarjetas[id];
    datos().tarjetas[id] = { desde: c?.desde || hoy, ...siguiente(c, nota, hoy) };
    guardar();
  }
  function estado(temas, hoy = DS.hoy()) {
    const d = datos().tarjetas, todas = tarjetas(temas), sinVer = todas.filter(c => !d[c.id]);
    return { todas, sinVer, nuevas: sinVer.slice(0, Math.max(0, NUEVAS - Object.values(d).filter(c => c.desde === hoy).length)),
      pendientes: todas.filter(c => d[c.id]?.toca <= hoy).sort((a, b) => d[a.id].toca.localeCompare(d[b.id].toca)),
      dominadas: todas.filter(c => d[c.id]?.caja >= DOMINADA).length };
  }
  const CREAR = {
    vf: (t, [texto, verdad, porque, p]) => ({ texto, opciones: [{ texto: 'Verdadero', ok: verdad }, { texto: 'Falso', ok: !verdad }], porque, p }),
    huecos: (t, [texto, op, p], azar) => ({ texto, opciones: DS.mezclar(op.map((o, i) => ({ texto: o, ok: i === 0 })), azar), porque: texto.replace('___', op[0]), p })
  };
  /* Verdadero o falso y completar: primero lo fallado, luego lo no visto y al final lo acertado. */
  function rapidas(tipo, temas, azar = Math.random) {
    const peso = id => ({ 0: 0, 1: 2 })[datos().rapidas[id]] ?? 1;
    const lista = temas.flatMap(t => (DS_RAPIDAS[t]?.[tipo] || []).map(x => { const q = CREAR[tipo](t, x, azar); return { ...q, id: `${tipo}|${t}|${x[0]}`, t, cita: DS.cita(t, q.p), etiqueta: t }; }));
    return DS.mezclar(lista, azar).sort((a, b) => peso(a.id) - peso(b.id));
  }
  function responder(id, ok) { datos().rapidas[id] = ok ? 1 : 0; guardar(); }
  function anotar(tipo, ok, total) { datos().historial = [{ at: Date.now(), tipo, ok, total }, ...datos().historial].slice(0, 100); guardar(); }
  return { INTERVALOS, NUEVAS, datos, tarjetas, siguiente, puntuar, estado, rapidas, responder, anotar };
})();
