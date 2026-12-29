'use strict';
/* Simulacro con el formato de la ordinaria de enero de 2026, sin DOM. */
DS.examen = (() => {
  const KEY = 'ds_examen_v1', datos = () => DS.almacen.leer(KEY), guardar = () => DS.almacen.guardar(KEY);
  const FORMATO = { test: 15, acierto: 0.2, fallo: 0.1, cortas: 2, minutos: 120, minutosTeoria: 20 };
  const r2 = n => Math.round((n + Number.EPSILON) * 100) / 100;
  /* respuestas: índice de opción en los datos (0 = correcta) o null si está en blanco.
     El examen no dice qué pasa si la resta deja el test en negativo: aquí el mínimo es 0. */
  function notaTest(respuestas) {
    const ok = respuestas.filter(r => r === 0).length, blanco = respuestas.filter(r => r === null).length, mal = respuestas.length - ok - blanco;
    return { ok, mal, blanco, nota: r2(Math.max(0, ok * FORMATO.acierto - mal * FORMATO.fallo)) };
  }
  /* Sin explicar decisiones, suposiciones y patrones, el ejercicio vale 0: lo avisa el propio examen. */
  const notaProblema = (problema, hechos, justificado) => justificado ? r2(problema.criterios.reduce((n, c, i) => n + (hechos.includes(i) ? c[0] : 0), 0)) : 0;
  function nuevo({ banco, cortas, enunciados = [], completo = true }, azar = Math.random) {
    const elegidas = [];
    // Dos por tema y el resto al azar: así ningún tema se queda fuera. Las prácticas también entran.
    for (const t of DS.IDS) elegidas.push(...DS.mezclar(banco.filter(q => q.t === t), azar).slice(0, 2));
    const resto = DS.mezclar(banco.filter(q => !elegidas.includes(q)), azar);
    while (elegidas.length < FORMATO.test) elegidas.push(resto.pop());
    const dos = [];
    for (const q of DS.mezclar(cortas, azar)) if (dos.length < FORMATO.cortas && !dos.some(x => x.t === q.t)) dos.push(q);
    const enunciado = completo && enunciados.length ? DS.mezclar(enunciados, azar)[0] : null;
    datos().actual = {
      fase: 'haciendo', inicio: Date.now(), minutos: enunciado ? FORMATO.minutos : FORMATO.minutosTeoria,
      test: DS.mezclar(elegidas, azar).map(q => ({ id: q.id, orden: DS.mezclar([0, 1, 2], azar), r: null })),
      cortas: dos.map(q => ({ id: q.id, texto: '', nota: null })),
      enunciado: enunciado?.id || null, problemas: enunciado ? enunciado.simulacro.map(id => ({ id, texto: '', hechos: [], justificado: false })) : []
    };
    guardar();
    return datos().actual;
  }
  const restante = (a, ahora = Date.now()) => Math.max(0, a.inicio + a.minutos * 60000 - ahora);
  function entregar(banco) {
    const a = datos().actual;
    if (a.fase !== 'haciendo') return;
    a.fase = 'corrigiendo'; a.fin = Math.min(Date.now(), a.inicio + a.minutos * 60000);
    for (const x of a.test) if (x.r !== null) DS.test.apuntar(banco.find(q => q.id === x.id), x.r === 0);
    DS.test.guardar(); guardar();
  }
  /* problemas: función id → problema. La teoría vale 5 y los problemas, otros 5. */
  function resumen(a, problema) {
    const test = notaTest(a.test.map(x => x.r)), cortas = r2(a.cortas.reduce((n, x) => n + (x.nota || 0), 0));
    const problemas = a.problemas.map(x => ({ id: x.id, nota: notaProblema(problema(x.id), x.hechos, x.justificado), max: problema(x.id).puntos }));
    const suma = r2(problemas.reduce((n, p) => n + p.nota, 0));
    return { test, cortas, problemas, notaProblemas: suma, total: r2(test.nota + cortas + suma), max: a.problemas.length ? 10 : 5 };
  }
  function archivar(res) {
    const a = datos().actual;
    datos().historial = [{ at: Date.now(), minutos: Math.round((a.fin - a.inicio) / 60000), test: res.test.nota, cortas: res.cortas, problemas: res.notaProblemas, total: res.total, max: res.max, enunciado: a.enunciado }, ...datos().historial].slice(0, 50);
    datos().actual = null; guardar();
  }
  function abandonar() { datos().actual = null; guardar(); }
  return { FORMATO, datos, guardar, notaTest, notaProblema, nuevo, restante, entregar, resumen, archivar, abandonar };
})();
