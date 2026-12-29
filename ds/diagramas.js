'use strict';
/* Dibuja en SVG diagramas de clases, de paquetes y de secuencia a partir de una descripción corta.
   La misma descripción genera el texto alternativo, así que dibujo y texto no se contradicen. */
DS.dibujo = (() => {
  const esc = DS.esc, CH = 6.7, r = n => Math.round(n * 10) / 10;
  const ancho = (t, ch = CH) => t.length * ch;
  let serie = 0;
  const lienzo = (w, h, cuerpo, texto) => {
    const id = `m${++serie}`;
    const marca = (n, d, cls, refX, w2 = 14, h2 = 12) => `<marker id="${id}${n}" viewBox="0 0 ${w2} ${h2}" refX="${refX}" refY="${h2 / 2}" markerWidth="${w2}" markerHeight="${h2}" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="${d}" class="${cls}"/></marker>`;
    return `<svg width="${Math.ceil(w) + 4}" height="${Math.ceil(h) + 4}" viewBox="-3 -3 ${Math.ceil(w) + 4} ${Math.ceil(h) + 4}" role="img" aria-label="${esc(texto)}"><defs>${marca('f', 'M2 1L12 6L2 11', 'dg-l', 12)}${marca('t', 'M1 1L13 6L1 11Z', 'dg-hueco', 13)}${marca('p', 'M1 1L12 6L1 11Z', 'dg-lleno', 12)}${marca('c', 'M1 6L9 1L17 6L9 11Z', 'dg-lleno', 17, 18)}${marca('a', 'M1 6L9 1L17 6L9 11Z', 'dg-hueco', 17, 18)}</defs>${cuerpo.replaceAll('url(#', `url(#${id}`)}</svg>`;
  };
  const VERBO = { asoc: 'conoce a', bi: 'se asocia con', her: 'hereda de', real: 'implementa', dep: 'depende de', comp: 'se compone de', agr: 'agrega' };

  /* clases: { id: [x, y, nombre, atributos, métodos, estereotipo] }; relaciones: [de, a, tipo, etiqueta, mult. de, mult. a, desvío].
     El desvío es un número o la lista de puntos del recorrido. Tipo 'clase': une una clase de asociación con la relación 'a+b'.
     paquetes: [[x, y, ancho, alto, nombre]] se pintan por detrás. */
  function clases({ clases, rel = [], paquetes = [] }) {
    const caja = {}, lineas = [], medio = {}, out = [], capa = [], texto = [];
    for (const [id, [x, y, nombre, atr = [], met = [], est]] of Object.entries(clases)) {
      const w = Math.max(86, ...[nombre, est ? `«${est}»` : ''].map(t => ancho(t, 8) + 18), ...[...atr, ...met].map(t => ancho(t, 6.5) + 16)), cab = est ? 40 : 28;
      const h = cab + (atr.length ? atr.length * 16 + 8 : 0) + (met.length ? met.length * 16 + 8 : 0);
      caja[id] = { x, y, w, h, nombre };
      let s = `<rect x="${x}" y="${y}" width="${r(w)}" height="${h}" class="dg-caja"/>`;
      if (est) s += `<text x="${r(x + w / 2)}" y="${y + 15}" text-anchor="middle" class="dg-est">«${esc(est)}»</text>`;
      s += `<text x="${r(x + w / 2)}" y="${y + (est ? 32 : 19)}" text-anchor="middle" class="dg-nombre">${esc(nombre)}</text>`;
      let yy = y + cab;
      for (const lista of [atr, met]) if (lista.length) { s += `<path d="M${x} ${yy}h${r(w)}" class="dg-l"/>`; lista.forEach((t, i) => { s += `<text x="${x + 8}" y="${yy + 16 + i * 16}" class="dg-t${/\{static\}/.test(t) ? ' dg-estatico' : ''}">${esc(t.replace(' {static}', ''))}</text>`; }); yy += lista.length * 16 + 8; }
      out.push(s);
      texto.push(`${est ? `${est === 'interface' ? 'Interfaz' : `Clase «${est}»`} ` : 'Clase '}${nombre}${atr.length ? `, con ${atr.join(', ').replaceAll('{static}', '(estático)')}` : ''}${met.length ? `; operaciones ${met.join(', ').replaceAll('{static}', '(estático)')}` : ''}.`);
    }
    let W = Math.max(...Object.values(caja).map(c => c.x + c.w), ...paquetes.map(p => p[0] + p[2])), H = Math.max(...Object.values(caja).map(c => c.y + c.h), ...paquetes.map(p => p[1] + p[3]));
    for (const [x, y, w, h, nombre] of paquetes) capa.push(`<path d="M${x} ${y + 20}V${y}h${r(ancho(nombre, 7.9) + 18)}v20" class="dg-paq"/><rect x="${x}" y="${y + 20}" width="${w}" height="${h - 20}" class="dg-paq"/><text x="${x + 9}" y="${y + 15}" class="dg-nombre">${esc(nombre)}</text>`);
    for (const [de, a, tipo, etq = '', m1 = '', m2 = '', d = 0] of rel) {
      const A = caja[de];
      if (tipo === 'clase') {
        const [mx, my] = medio[a], dentroX = mx > A.x && mx < A.x + A.w, q = dentroX ? [mx, my < A.y ? A.y : A.y + A.h] : [mx < A.x ? A.x : A.x + A.w, Math.min(Math.max(my, A.y + 8), A.y + A.h - 8)];
        capa.push(`<path d="M${r(q[0])} ${r(q[1])}L${r(mx)} ${r(my)}" class="dg-l dg-disc"/>`); lineas.push({ de, a: null, p: [q, [mx, my]] });
        texto.push(`${A.nombre} es la clase de asociación entre ${a.split('+').map(id => caja[id].nombre).join(' y ')}.`); continue;
      }
      const B = caja[a];
      const x0 = Math.max(A.x, B.x), x1 = Math.min(A.x + A.w, B.x + B.w), y0 = Math.max(A.y, B.y), y1 = Math.min(A.y + A.h, B.y + B.h);
      let p, lx, ly, vertical;
      if (Array.isArray(d)) { p = d; const [q, z] = d.length > 2 ? [d[1], d[2]] : d; vertical = q[0] === z[0]; lx = vertical ? q[0] + 7 : (q[0] + z[0]) / 2; ly = vertical ? (q[1] + z[1]) / 2 + 4 : q[1] - 6; }
      else if (de === a) { const x = A.x + A.w, y = A.y + 12; p = [[x, y], [x + 26, y], [x + 26, y + 26], [x, y + 26]]; lx = x + 30; ly = y + 17; W = Math.max(W, lx + ancho(etq, 6) + 6); }
      else if (x1 - x0 > 12) { const x = (x0 + x1) / 2 + d, baja = A.y < B.y; p = [[x, baja ? A.y + A.h : A.y], [x, baja ? B.y : B.y + B.h]]; lx = x + 7; ly = (p[0][1] + p[1][1]) / 2 + 4; vertical = true; }
      else if (y1 - y0 > 8) { const y = (y0 + y1) / 2 + d, der = A.x < B.x; p = [[der ? A.x + A.w : A.x, y], [der ? B.x : B.x + B.w, y]]; lx = (p[0][0] + p[1][0]) / 2; ly = y - 6; }
      else { // en Z: sale de un borde horizontal, cruza por el hueco entre filas y entra en vertical
        const baja = A.y < B.y, xa = A.x + A.w / 2 + d, xb = B.x + B.w / 2 + d, ya = baja ? A.y + A.h : A.y, yb = baja ? B.y : B.y + B.h, ym = (ya + yb) / 2;
        p = [[xa, ya], [xa, ym], [xb, ym], [xb, yb]]; lx = (xa + xb) / 2; ly = ym - 5;
      }
      lineas.push({ de, a, p, tipo }); { const [q, z] = p.length > 2 ? [p[1], p[2]] : p; medio[`${de}+${a}`] = [(q[0] + z[0]) / 2, (q[1] + z[1]) / 2]; }
      const punta = { asoc: ' marker-end="url(#f)"', bi: '', her: ' marker-end="url(#t)"', real: ' marker-end="url(#t)"', dep: ' marker-end="url(#f)"', comp: ' marker-start="url(#c)" marker-end="url(#f)"', agr: ' marker-start="url(#a)" marker-end="url(#f)"' }[tipo];
      capa.push(`<path d="M${p.map(q => `${r(q[0])} ${r(q[1])}`).join('L')}" class="dg-l${tipo === 'real' || tipo === 'dep' ? ' dg-disc' : ''}"${punta}/>`);
      const anc = vertical || de === a ? 'start' : 'middle';
      if (etq) capa.push(`<text x="${r(lx)}" y="${r(ly)}" text-anchor="${anc}" class="dg-etq">${esc(etq)}</text>`);
      const mult = (t, q, z) => { if (!t) return; const v = q[0] === z[0], s = v ? Math.sign(z[1] - q[1]) : Math.sign(z[0] - q[0]); capa.push(v ? `<text x="${r(q[0] - 7)}" y="${r(q[1] + (s > 0 ? 17 : -9))}" text-anchor="end" class="dg-etq">${esc(t)}</text>` : `<text x="${r(q[0] + s * 8)}" y="${r(q[1] + 15)}" text-anchor="${s > 0 ? 'start' : 'end'}" class="dg-etq">${esc(t)}</text>`); };
      mult(m1, p[0], p[1]); mult(m2, p.at(-1), p.at(-2));
      texto.push(`${A.nombre}${m1 ? ` (${m1})` : ''} ${VERBO[tipo]} ${B.nombre}${m2 ? ` (${m2})` : ''}${etq ? `: ${etq}` : ''}.`);
    }
    for (const p of paquetes) texto.unshift(`Paquete ${p[4]}: ${Object.values(caja).filter(c => c.x >= p[0] && c.x < p[0] + p[2] && c.y >= p[1] && c.y < p[1] + p[3]).map(c => c.nombre).join(', ') || 'agrupa los paquetes de dentro'}.`);
    const t = texto.join(' ');
    return { svg: lienzo(W + 8, H + 8, capa.join('') + out.join(''), t), texto: t, caja, lineas };
  }

  /* objetos: [[id, 'nombre']]; el que empieza por «@» es un actor.
     mensajes: [de, a, texto, tipo] con tipo '' (llamada), 'r' (retorno), 'c' (creación) o 'x' (destrucción);
     marcos: ['loop'|'alt'|'opt', condición], ['else', condición], ['fin']; ['nota', texto]. */
  function secuencia({ objetos, mensajes }) {
    const n = objetos.length, idx = new Map(objetos.map(([id], i) => [id, i])), nom = objetos.map(o => o[1].replace(/^@/, '')), wCab = nom.map(t => Math.max(64, ancho(t, 7.9) + 16));
    const gap = Array.from({ length: n - 1 }, (_, i) => (wCab[i] + wCab[i + 1]) / 2 + 14), suma = (a, b) => gap.slice(a, b).reduce((s, g) => s + g, 0);
    let extra = 0;
    for (const m of mensajes) {
      if (!idx.has(m[0])) continue;
      const i = idx.get(m[0]), j = idx.get(m[1]), falta = ancho(m[2], 6.3) + 26;
      if (i === j) { if (i < n - 1) gap[i] = Math.max(gap[i], falta + 28); else extra = Math.max(extra, falta + 20 - wCab[i] / 2); continue; }
      const a = Math.min(i, j), b = Math.max(i, j), hay = suma(a, b), hueco = falta + (m[3] === 'c' ? wCab[j] / 2 : 0);
      if (hueco > hay) for (let k = a; k < b; k++) gap[k] += (hueco - hay) / (b - a);
    }
    const x = [wCab[0] / 2 + 14]; gap.forEach((g, i) => { x[i + 1] = x[i] + g; });
    const W = x[n - 1] + wCab[n - 1] / 2 + extra + 16, creado = new Map(), muere = new Map(), out = [], pila = [], texto = [`Participan: ${nom.join(', ')}.`];
    const actor = objetos.map(o => o[1].startsWith('@')), alto = actor.some(Boolean) ? 62 : 36;
    const cabeza = (i, y) => actor[i] ? `<g class="dg-l"><circle cx="${r(x[i])}" cy="${y + 8}" r="6"/><path d="M${r(x[i])} ${y + 14}v14m-10 -9h20m-18 20l8 -11l8 11"/></g><text x="${r(x[i])}" y="${y + 54}" text-anchor="middle" class="dg-nombre">${esc(nom[i])}</text>`
      : `<rect x="${r(x[i] - wCab[i] / 2)}" y="${y}" width="${r(wCab[i])}" height="28" class="dg-caja"/><text x="${r(x[i])}" y="${y + 19}" text-anchor="middle" class="dg-nombre dg-sub">${esc(nom[i])}</text>`;
    let y = alto + 24, k = 0;
    for (const m of mensajes) {
      const [de, a, t, tipo] = m;
      if (['loop', 'alt', 'opt'].includes(de)) { pila.push({ y: y - 8, tipo: de, cond: a, p: pila.length, cortes: [] }); texto.push(`${de === 'loop' ? 'Se repite' : de === 'alt' ? 'Si' : 'Solo si'} ${a}:`); y += 30; continue; }
      if (de === 'else') { pila.at(-1).cortes.push([y - 6, a]); texto.push(`Si no, ${a}:`); y += 26; continue; }
      if (de === 'fin') {
        const f = pila.pop(), m0 = 4 + f.p * 7, w = W - 2 * m0;
        out.unshift(`<rect x="${m0}" y="${f.y}" width="${r(w)}" height="${y - f.y}" class="dg-marco"/><path d="M${m0} ${f.y + 18}h34l8 -8v-10" class="dg-marco"/><text x="${m0 + 7}" y="${f.y + 13}" class="dg-nombre">${f.tipo}</text><text x="${m0 + 54}" y="${f.y + 14}" class="dg-etq">[${esc(f.cond)}]</text>${f.cortes.map(([yy, c]) => `<path d="M${m0} ${yy}h${r(w)}" class="dg-l dg-disc"/><text x="${m0 + 10}" y="${yy + 14}" class="dg-etq">[${esc(c)}]</text>`).join('')}`);
        texto.push('Fin del bloque.'); y += 14; continue;
      }
      if (de === 'nota') { out.push(`<text x="${r(W / 2)}" y="${y + 8}" text-anchor="middle" class="dg-etq">${esc(a)}</text>`); texto.push(`${a}.`); y += 24; continue; }
      const i = idx.get(de), j = idx.get(a); k++;
      if (i === j) { out.push(`<path d="M${r(x[i])} ${y}h22v16h-20" class="dg-l" marker-end="url(#p)"/><text x="${r(x[i] + 28)}" y="${y + 12}" class="dg-t">${esc(t)}</text>`); texto.push(`${k}. ${nom[i]} se envía ${t}.`); y += 36; continue; }
      const der = j > i;
      if (tipo === 'c') { creado.set(j, y - 14); const x2 = x[j] + (der ? -1 : 1) * wCab[j] / 2; out.push(`<path d="M${r(x[i])} ${y}H${r(x2)}" class="dg-l dg-disc" marker-end="url(#f)"/><text x="${r((x[i] + x2) / 2)}" y="${y - 6}" text-anchor="middle" class="dg-t">${esc(t)}</text>`); texto.push(`${k}. ${nom[i]} crea ${nom[j]} con ${t}.`); y += 42; continue; }
      out.push(`<path d="M${r(x[i])} ${y}H${r(x[j])}" class="dg-l${tipo === 'r' ? ' dg-disc' : ''}" marker-end="url(#${tipo === 'r' ? 'f' : 'p'})"/><text x="${r((x[i] + x[j]) / 2)}" y="${y - 6}" text-anchor="middle" class="dg-t">${esc(t)}</text>`);
      texto.push(tipo === 'r' ? `${k}. ${nom[i]} devuelve ${t} a ${nom[j]}.` : `${k}. ${nom[i]} envía ${t} a ${nom[j]}.`);
      if (tipo === 'x') { muere.set(j, y); out.push(`<path d="M${r(x[j] - 7)} ${y - 7}l14 14m0 -14l-14 14" class="dg-l dg-gorda"/>`); }
      y += 30;
    }
    const vidas = objetos.map((_, i) => `<path d="M${r(x[i])} ${creado.has(i) ? creado.get(i) + 28 : alto}V${muere.get(i) ?? y}" class="dg-l dg-vida"/>${cabeza(i, creado.get(i) ?? (actor[i] ? 2 : alto - 30))}`).join('');
    const t = texto.join(' ');
    return { svg: lienzo(W, y + 8, vidas + out.join(''), t), texto: t };
  }
  /* boceto: { ventana, filas: [[etiqueta, tipo, ejemplo]], botones: [] }. Tipos: texto, lista, dato, tabla. */
  function boceto({ ventana, filas, botones }) {
    const W = 400; let y = 46; const out = [];
    const NOMBRE = { texto: 'campo de texto', lista: 'lista desplegable', dato: 'dato que muestra el sistema', tabla: 'tabla' };
    for (const [etq, tipo, ej = ''] of filas) {
      if (tipo === 'tabla') {
        const f = ej.split('|'); out.push(`<text x="18" y="${y + 14}" class="dg-t">${esc(etq)}</text>`); y += 22;
        f.forEach((l, i) => out.push(`<rect x="18" y="${y + i * 22}" width="${W - 36}" height="22" class="${i ? 'dg-caja' : 'dg-paq'}"/><text x="26" y="${y + 15 + i * 22}" class="dg-t">${esc(l)}</text>`));
        y += f.length * 22 + 14; continue;
      }
      out.push(`<text x="18" y="${y + 17}" class="dg-t">${esc(etq)}</text>`);
      if (tipo === 'dato') out.push(`<text x="150" y="${y + 17}" class="dg-nombre">${esc(ej)}</text>`);
      else out.push(`<rect x="150" y="${y}" width="${W - 168}" height="26" class="dg-caja"/><text x="158" y="${y + 17}" class="dg-t">${esc(ej)}</text>${tipo === 'lista' ? `<path d="M${W - 34} ${y + 10}l5 6l5 -6" class="dg-l"/>` : ''}`);
      y += 36;
    }
    let x = W - 18; const pie = y + 8;
    for (const b of [...botones].reverse()) { const w = ancho(b, 7) + 26; x -= w; out.push(`<rect x="${r(x)}" y="${pie}" width="${r(w)}" height="30" rx="6" class="dg-paq"/><text x="${r(x + w / 2)}" y="${pie + 19}" text-anchor="middle" class="dg-nombre">${esc(b)}</text>`); x -= 10; }
    const H = pie + 44, t = `Ventana «${ventana}». ${filas.map(f => `${f[0]}: ${NOMBRE[f[1]]}${f[2] ? `, por ejemplo ${f[2].replaceAll('|', '; ')}` : ''}.`).join(' ')} Botones: ${botones.join(', ')}.`;
    return { svg: lienzo(W, H, `<rect x="0" y="0" width="${W}" height="${H}" class="dg-caja"/><rect x="0" y="0" width="${W}" height="30" class="dg-paq"/><text x="12" y="20" class="dg-nombre">${esc(ventana)}</text>${out.join('')}`, t), texto: t };
  }
  const pintar = d => d.objetos ? secuencia(d) : d.ventana ? boceto(d) : clases(d);
  const figura = (d, titulo) => { const { svg, texto } = pintar(d); return `<figure class="dg"><div class="dg-caja-scroll" tabindex="0" role="group" aria-label="${esc(titulo)}">${svg}</div><figcaption><span>${esc(titulo)}</span><button type="button" class="secondary" data-ampliar>Ampliar</button></figcaption><details><summary>Leer el diagrama en texto</summary><p>${esc(texto)}</p></details></figure>`; };

  /* Ampliar: ventana propia con zoom. La página de detrás no se mueve. */
  if (typeof document !== 'undefined') document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-ampliar]');
    if (!b) return;
    const fig = b.closest('.dg'), d = document.createElement('dialog');
    d.className = 'dg-visor'; d.setAttribute('aria-label', `Diagrama: ${fig.querySelector('figcaption span').textContent}`);
    d.innerHTML = '<div class="dg-barra"><button type="button" data-z="-1" aria-label="Alejar">−</button><button type="button" data-z="1" aria-label="Acercar">+</button><button type="button" class="secondary" data-cerrar>Cerrar</button></div><div class="dg-lienzo" tabindex="0"></div>';
    const svg = fig.querySelector('svg').cloneNode(true), w = Number(svg.getAttribute('width')), h = Number(svg.getAttribute('height'));
    d.querySelector('.dg-lienzo').append(svg); document.body.append(d); d.showModal();
    const lienzo = d.querySelector('.dg-lienzo'); let z = Math.max(1, Math.min(2.2, (lienzo.clientWidth - 24) / w, (lienzo.clientHeight - 24) / h));
    const poner = () => { svg.setAttribute('width', w * z); svg.setAttribute('height', h * z); }; poner();
    d.querySelectorAll('[data-z]').forEach(x => { x.onclick = () => { z = Math.min(4, Math.max(0.4, z * (x.dataset.z > 0 ? 1.3 : 1 / 1.3))); poner(); }; });
    d.querySelector('[data-cerrar]').onclick = () => d.close();
    d.onclose = () => { d.remove(); b.focus(); };
  });
  return { pintar, figura };
})();
