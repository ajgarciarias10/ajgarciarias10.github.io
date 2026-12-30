'use strict';
/* Láminas del temario. No están en el sitio: se cargan de un archivo del propio alumno y se guardan solo en
   este navegador (IndexedDB «ds_laminas»). Con ellas cargadas, cada cita de página abre su lámina.
   Archivo .dsfotos: «DSFOTOS1», longitud de la cabecera (uint32 LE), cabecera JSON { indice: [[clave, inicio, tamaño]] } e imágenes WebP seguidas.
   Las claves son «fuente:página», igual que en las citas. */
DS.laminas = (() => {
  const esc = DS.esc, BD = 'ds_laminas', FIRMA = 'DSFOTOS1';
  const NOMBRES = Object.entries(DS.FUENTES).map(([doc, [nombre]]) => [nombre, doc]);
  let bd, claves = new Set();
  const pedir = r => new Promise((bien, mal) => { r.onsuccess = () => bien(r.result); r.onerror = () => mal(r.error); });
  const abrir = () => bd ||= new Promise((bien, mal) => {
    const r = indexedDB.open(BD, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('fotos');
    r.onsuccess = () => bien(r.result); r.onerror = r.onblocked = () => mal(r.error || new Error('El navegador no deja guardar imágenes.'));
  });
  const almacen = async modo => (await abrir()).transaction('fotos', modo).objectStore('fotos');
  const url = async clave => { const b = await pedir((await almacen('readonly')).get(clave)); return b ? URL.createObjectURL(b) : null; };
  const clave = (tema, p) => { const f = DS.fuente(tema, p); return `${f.doc}:${f.n}`; };

  /* Lee el índice y comprueba que todo cuadra antes de guardar nada. */
  async function leerArchivo(archivo) {
    const malo = () => new Error('Este archivo no es un paquete de láminas válido.');
    const inicio = new DataView(await archivo.slice(0, 12).arrayBuffer());
    if (inicio.byteLength < 12 || [...FIRMA].some((c, i) => inicio.getUint8(i) !== c.charCodeAt(0))) throw malo();
    const largo = inicio.getUint32(8, true);
    if (!largo || largo > 1e6 || 12 + largo > archivo.size) throw malo();
    let indice;
    try { indice = JSON.parse(await archivo.slice(12, 12 + largo).text()).indice; } catch (e) { throw malo(); }
    const base = 12 + largo, vale = x => Array.isArray(x) && typeof x[0] === 'string' && DS.fuente('', x[0]).existe && [x[1], x[2]].every(n => Number.isInteger(n) && n >= 0) && x[2] > 0 && base + x[1] + x[2] <= archivo.size;
    if (!Array.isArray(indice) || !indice.length || !indice.every(vale)) throw malo();
    return indice.map(([k, i, n]) => [k, archivo.slice(base + i, base + i + n, 'image/webp')]);
  }
  async function importar(archivo) {
    const fotos = await leerArchivo(archivo);
    // Se copian los datos: así la lámina no depende de que el archivo siga en su sitio.
    const copias = await Promise.all(fotos.map(async ([k, b]) => [k, new Blob([await b.arrayBuffer()], { type: 'image/webp' })]));
    const a = await almacen('readwrite'), t = a.transaction;
    const fin = new Promise((bien, mal) => { t.oncomplete = bien; t.onabort = t.onerror = () => mal(t.error?.name === 'QuotaExceededError' ? new Error('No hay espacio en el navegador para las láminas.') : t.error); });
    a.clear(); copias.forEach(([k, b]) => a.put(b, k)); await fin;
    claves = new Set(copias.map(x => x[0])); return claves.size;
  }
  async function borrar() { const a = await almacen('readwrite'); await pedir(a.clear()); claves = new Set(); }

  /* Visor: lámina grande, con zoom y paso a la anterior o la siguiente. */
  let visor;
  async function ver(k) {
    if (!visor) {
      visor = document.createElement('dialog'); visor.className = 'dg-visor lam-visor';
      visor.innerHTML = '<div class="dg-barra"><button type="button" data-paso="-1" aria-label="Lámina anterior">←</button><button type="button" data-paso="1" aria-label="Lámina siguiente">→</button><button type="button" data-zoom="0.8" aria-label="Alejar">−</button><button type="button" data-zoom="1.25" aria-label="Acercar">+</button><button type="button" data-cerrar>Cerrar</button></div><p class="lam-pie" role="status"></p><div class="dg-lienzo" tabindex="0"><img alt=""></div>';
      document.body.append(visor);
      visor.querySelector('[data-cerrar]').onclick = () => visor.close();
      visor.querySelectorAll('[data-paso]').forEach(b => { b.onclick = () => mover(Number(b.dataset.paso)); });
      visor.querySelectorAll('[data-zoom]').forEach(b => { b.onclick = () => zoom(visor.ancho * Number(b.dataset.zoom)); });
      visor.onkeydown = e => { const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (n && visor.ancho <= 1) { e.preventDefault(); mover(n); } };
      visor.onclick = e => { if (e.target === visor) visor.close(); };
    }
    zoom(1); if (!visor.open) visor.showModal();
    await poner(k);
  }
  const zoom = n => { visor.ancho = Math.min(4, Math.max(0.5, n)); visor.querySelector('img').style.width = `${visor.ancho * 100}%`; };
  const vecina = n => { const [doc, p] = partir(visor.clave), k = `${doc}:${p + n}`; return claves.has(k) ? k : null; };
  const partir = k => [k.slice(0, k.lastIndexOf(':')), Number(k.slice(k.lastIndexOf(':') + 1))];
  const mover = n => { const k = vecina(n); if (k) poner(k); };
  async function poner(k) {
    visor.clave = k; const img = visor.querySelector('img'), src = await url(k); if (visor.clave !== k) return;
    if (img.src) URL.revokeObjectURL(img.src); img.src = src; img.alt = `Lámina ${DS.cita('', k)}`;
    visor.querySelector('.lam-pie').textContent = DS.cita('', k); visor.querySelector('.dg-lienzo').scrollTo(0, 0);
    visor.querySelectorAll('[data-paso]').forEach(b => { b.disabled = !vecina(Number(b.dataset.paso)); });
  }

  /* Convierte en botones las citas «T2.1, p. 22» de la página. Si hay varias, una por página. */
  const PARTE = /^(.*?)(, pp?\. )([\d, ]+)$/;
  function enlazar(raiz) {
    if (!claves.size) return;
    raiz.querySelectorAll('.cita:not([data-lam])').forEach(el => {
      el.dataset.lam = '';
      if (el.children.length) return;
      const html = el.textContent.split(' · ').map(parte => {
        const m = PARTE.exec(parte), previo = m && /^Apoyo: /.exec(m[1])?.[0] || '', nombre = m && m[1].slice(previo.length), doc = m && NOMBRES.find(x => x[0] === nombre)?.[1];
        if (!doc) return esc(parte);
        const paginas = m[3].split(', '), boton = (n, texto) => claves.has(`${doc}:${n}`) ? `<button type="button" class="lam-cita" data-lamina="${esc(doc)}:${n}" aria-label="Ver la lámina ${esc(nombre)}, página ${n}">${esc(texto)}</button>` : esc(texto);
        return esc(previo) + (paginas.length === 1 ? boton(paginas[0], parte.slice(previo.length)) : esc(nombre + m[2]) + paginas.map(n => boton(n, n)).join(', '));
      });
      el.innerHTML = html.join(' · ');
    });
  }
  /* Tira de miniaturas. citas: [[tema, página]]. */
  function tira(titulo, citas) {
    const ks = [...new Set(citas.map(([t, p]) => clave(t, p)))];
    return `<section class="laminas" data-tira="${esc(ks.join(' '))}" data-titulo="${esc(titulo)}"></section>`;
  }
  function pintarTiras(raiz) {
    raiz.querySelectorAll('[data-tira]:not([data-lam])').forEach(async el => {
      el.dataset.lam = ''; await lista;
      const ks = el.dataset.tira.split(' ').filter(k => claves.has(k)).sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
      if (!claves.size) { el.innerHTML = '<p class="muted">Puedes ver aquí las diapositivas. <a href="progreso.html#laminas">Cargar las láminas</a></p>'; return; }
      if (!ks.length) return;
      el.innerHTML = `<h3>${esc(el.dataset.titulo)}</h3><div class="lam-tira" role="group" aria-label="${esc(el.dataset.titulo)}">${ks.map(k => `<button type="button" data-lamina="${esc(k)}" aria-label="Ampliar la lámina ${esc(DS.cita('', k))}"><img alt="" width="240" height="135"><span>${esc(DS.cita('', k))}</span></button>`).join('')}</div>`;
      const libres = []; for (const b of el.querySelectorAll('[data-lamina]')) { const src = await url(b.dataset.lamina); if (src) { libres.push(src); b.querySelector('img').src = src; } }
      const mira = new MutationObserver(() => { if (!el.isConnected) { mira.disconnect(); libres.forEach(URL.revokeObjectURL); } }); mira.observe(document.querySelector('main'), { childList: true, subtree: true });
    });
  }
  const repasar = () => { const m = document.querySelector('main'); enlazar(m); pintarTiras(m); };

  /* Control de Progreso. */
  function control(el) {
    const estado = (texto, tipo) => { const p = el.querySelector('[role="status"]'); p.className = `aviso ${tipo}`; p.textContent = texto; };
    const pintar = () => { el.querySelector('[data-hay]').textContent = claves.size ? `Tienes ${claves.size} láminas en este navegador. Toca cualquier cita de página para verla.` : 'En este navegador todavía no hay láminas.'; el.querySelector('[data-borrar]').hidden = !claves.size; };
    pintar();
    el.querySelector('input').onchange = async e => {
      const archivo = e.target.files[0]; e.target.value = ''; if (!archivo) return;
      estado('Guardando las láminas…', '');
      try { const n = await importar(archivo); pintar(); estado(`${n} láminas guardadas.`, 'es-ok'); } catch (err) { estado(err.message || 'No se pudieron guardar las láminas.', 'es-mal'); }
    };
    el.querySelector('[data-borrar]').onclick = async () => { if (!confirm('¿Quitar las láminas de este navegador? Tu progreso no cambia.')) return; try { await borrar(); pintar(); estado('Láminas quitadas.', 'es-ok'); } catch (err) { estado('No se pudieron quitar.', 'es-mal'); } };
  }

  const lista = (async () => { try { claves = new Set(await pedir((await almacen('readonly')).getAllKeys())); } catch (e) { /* sin IndexedDB la web funciona igual, sin láminas */ } })();
  lista.then(() => {
    const el = document.getElementById('laminas'); if (el) control(el);
    repasar(); new MutationObserver(repasar).observe(document.querySelector('main'), { childList: true, subtree: true });
    document.addEventListener('click', e => { const b = e.target.closest('[data-lamina]'); if (b) ver(b.dataset.lamina); });
  });
  return { tira, leerArchivo, importar, borrar };
})();
