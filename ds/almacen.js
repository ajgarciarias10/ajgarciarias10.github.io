'use strict';
/* Único sitio que lee y escribe el progreso. Todas las claves empiezan por «ds_»: este sitio
   comparte dominio con ipo/ y no debe tocar sus datos. */
DS.almacen = (() => {
  const INICIAL = {
    ds_tests_v1: () => ({ version: 1, respuestas: {}, sesion: null, historial: [] }),
    ds_cortas_v1: () => ({ version: 1, respuestas: {}, sesion: null, historial: [] }),
    ds_memoria_v1: () => ({ version: 1, tarjetas: {}, rapidas: {}, historial: [] }),
    ds_lecciones_v1: () => ({ version: 1, temas: {} }),
    ds_problemas_v1: () => ({ version: 1, problemas: {} }),
    ds_casos_v1: () => ({ version: 1, casos: {} }),
    ds_examen_v1: () => ({ version: 1, actual: null, historial: [] })
  };
  const CLAVES = Object.keys(INICIAL), cache = {}, danadas = new Set();
  const store = () => window.DSStorage || localStorage;
  const avisar = texto => window.dispatchEvent(new CustomEvent('ds-aviso', { detail: texto }));
  const valido = v => Boolean(v) && typeof v === 'object' && !Array.isArray(v) && v.version === 1;
  function leer(clave) {
    if (cache[clave]) return cache[clave];
    let valor = null;
    try {
      const texto = store().getItem(clave);
      valor = texto === null ? null : JSON.parse(texto);
      if (texto !== null && !valido(valor)) throw new Error('formato desconocido');
    } catch (e) {
      // Si no se entiende lo guardado, no se escribe encima: podría ser recuperable.
      danadas.add(clave); valor = null;
      avisar('No se pudo leer parte de tu progreso, así que no se guardarán cambios encima. Importa una copia en Progreso.');
    }
    return (cache[clave] = { ...INICIAL[clave](), ...valor });
  }
  function guardar(clave) {
    if (danadas.has(clave)) { avisar('Esto no se ha guardado: lo que había antes está dañado. Importa una copia en Progreso.'); return false; }
    try { store().setItem(clave, JSON.stringify(leer(clave))); return true; }
    catch (e) { avisar(`No se ha podido guardar tu progreso. ${e.name === 'QuotaExceededError' ? 'El navegador no tiene espacio.' : e.message || ''}`); return false; }
  }
  function exportar() {
    const datos = {};
    for (const clave of CLAVES) { const texto = store().getItem(clave); if (texto !== null) datos[clave] = JSON.parse(texto); }
    return { app: 'ds-study-lab', version: 1, fecha: new Date().toISOString(), datos };
  }
  /* Sustituye todo el progreso por el de la copia. Si algo falla, deja lo que había. */
  function importar(copia) {
    if (!copia || copia.app !== 'ds-study-lab' || copia.version !== 1 || !copia.datos) throw new Error('El archivo no es una copia de DS Study Lab.');
    for (const [clave, v] of Object.entries(copia.datos)) if (!CLAVES.includes(clave) || !valido(v)) throw new Error('La copia contiene datos que este sitio no reconoce.');
    const antes = CLAVES.map(clave => [clave, store().getItem(clave)]);
    const poner = ([clave, texto]) => texto === null ? store().removeItem(clave) : store().setItem(clave, texto);
    try { CLAVES.forEach(clave => poner([clave, copia.datos[clave] ? JSON.stringify(copia.datos[clave]) : null])); }
    catch (e) { antes.forEach(poner); throw new Error('No cabe la copia en el navegador. Tu progreso sigue como estaba.'); }
    CLAVES.forEach(clave => { delete cache[clave]; }); danadas.clear();
  }
  return { CLAVES, leer, guardar, exportar, importar };
})();
