'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const M = window.IPOMemoria;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mezclar = list => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const TEMAS = Object.keys(ACTIVIDADES).map(Number);
  const visto = temaProfesor();
  let tema = new URLSearchParams(location.search).get('tema');
  if (!TEMAS.includes(Number(tema))) tema = 'visto';
  const temas = () => tema === 'visto' ? TEMAS.filter(t => t <= visto || M.data.lecciones[t]) : [Number(tema)];
  const de = tipo => M.actividades(tipo, temas());
  const zona = $('mem-actividad');
  let pasos = [], hechos = 0, aciertos = 0, intentos = 0, fallados = new Map(), tecla = null;

  const NOMBRES = {
    simulacro: ['Simulacro V/F', '20 afirmaciones. Cada fallo quita un acierto.'],
    tarjetas: ['Tarjetas', 'Responde a la pregunta antes de girarla.'],
    escribir: ['Escribir', 'Lee la definición y escribe el término.'],
    vf: ['Verdadero o falso', 'Nivel de examen, con el porqué de cada una.'],
    huecos: ['Completar', 'Elige la palabra que falta.'],
    intruso: ['¿Cuál sobra?', 'Encuentra el que no encaja.'],
    relacionar: ['Relacionar', 'Une cada elemento con su pareja.'],
    clasificar: ['Clasificar', 'Decide a qué grupo pertenece cada caso.'],
    ordenar: ['Ordenar', 'Pon las fases en su orden correcto.']
  };
  const TITULO = { hoy: 'Repaso de hoy', practica: 'Práctica', fondo: 'Repaso a fondo', ...Object.fromEntries(Object.entries(NOMBRES).map(([k, v]) => [k, v[0]])) };
  const paso = (tipo, dato) => ({ tipo, dato });
  // Al practicar por libre salen antes los conceptos que peor se recuerdan.
  const flojos = n => mezclar(M.conceptos(temas())).sort((a, b) => (M.data.cards[a.id]?.box ?? 0) - (M.data.cards[b.id]?.box ?? 0)).slice(0, n);
  const grupoRelacionar = lista => {
    const base = lista.slice(0, 5);
    const resto = mezclar(M.conceptos(temas())).filter(c => !base.some(b => b.id === c.id));
    return mezclar([...base, ...resto].slice(0, 5));
  };
  const CREAR = {
    simulacro: () => [paso('simulacro', { preguntas: M.rapidas('vf', temas()).slice(0, 20), respuestas: {} })],
    tarjetas: () => flojos(10).map(c => paso('tarjetas', c)),
    escribir: () => flojos(8).map(c => paso('escribir', c)),
    vf: () => M.rapidas('vf', temas()).slice(0, 10).map(q => paso('vf', q)),
    huecos: () => M.rapidas('huecos', temas()).slice(0, 8).map(q => paso('huecos', q)),
    intruso: () => M.rapidas('intruso', temas()).slice(0, 8).map(q => paso('intruso', q)),
    relacionar: () => [...de('relacionar').slice(0, 3).map(a => paso('relacionar', a)), paso('relacionar', grupoRelacionar(flojos(5)))],
    clasificar: () => de('clasificar').slice(0, 3).map(a => paso('clasificar', a)),
    ordenar: () => de('ordenar').slice(0, 3).map(a => paso('ordenar', a))
  };
  CREAR.practica = () => [...CREAR.vf().slice(0, 9), ...CREAR.huecos().slice(0, 2), ...CREAR.intruso().slice(0, 1), ...CREAR.relacionar().slice(0, 1), ...CREAR.clasificar().slice(0, 1), ...CREAR.ordenar().slice(0, 1)];
  /* A fondo: 25 preguntas y 8 ejercicios, intercalados. Lo fallado y lo no visto van primero, así
     que repetirlo acaba recorriendo toda la batería. */
  CREAR.fondo = () => {
    const preguntas = M.porRepasar(['vf', 'huecos', 'intruso'].flatMap(t => M.rapidas(t, temas()).map(q => ({ id: q.id, p: paso(t, q) })))).slice(0, 25).map(x => x.p);
    const ejercicios = M.porRepasar(['relacionar', 'clasificar', 'ordenar'].flatMap(t => de(t).map(a => ({ id: a.id, p: paso(t, a) })))).slice(0, 8).map(x => x.p);
    return preguntas.flatMap((p, n) => n % 3 === 2 && ejercicios.length ? [p, ejercicios.shift()] : [p]);
  };

  /* Una sesión a medias se guarda con referencias y se reconstruye al volver. */
  const aRef = ({ tipo, dato }) => [tipo, tipo === 'simulacro' ? [dato.preguntas.map(q => q.id), dato.respuestas] : Array.isArray(dato) ? dato.map(c => c.id) : dato.titulo ? [dato.tema, dato.titulo] : dato.id];
  function deRef([tipo, ref]) {
    let dato;
    if (tipo === 'simulacro') { const todas = M.rapidas('vf', TEMAS); dato = { preguntas: ref[0].map(id => todas.find(q => q.id === id)).filter(Boolean), respuestas: ref[1] }; }
    else if (tipo === 'tarjetas' || tipo === 'escribir') dato = M.conceptos(TEMAS).find(c => c.id === ref);
    else if (['vf', 'huecos', 'intruso'].includes(tipo)) dato = M.rapidas(tipo, TEMAS).find(q => q.id === ref);
    else if (tipo === 'relacionar' && typeof ref[0] === 'string') { dato = ref.map(id => M.conceptos(TEMAS).find(c => c.id === id)); if (!dato.every(Boolean)) dato = null; }
    else dato = M.actividades(tipo, [ref[0]]).find(x => x.titulo === ref[1]);
    return dato ? paso(tipo, dato) : null;
  }
  const guardarSesion = () => M.guardarSesion({ tipo: zona.dataset.tipo, tema, hechos, aciertos, intentos,
    pasos: pasos.map(aRef), fallados: [...fallados].map(([id, c]) => [id, { termino: c.termino, def: c.def }]) });
  const cerrarAnterior = () => { const s = M.data.sesion; if (s) M.registrar({ ...s, completa: false }); };

  // Los conceptos nuevos entran por las lecciones; aquí solo se repasa lo ya visto.
  function crearHoy() {
    const e = M.estado(temas());
    const lista = e.pendientes.slice(0, 15);
    if (!lista.length) return [];
    const conocidos = new Set(e.todas.filter(c => M.data.cards[c.id]).map(c => Number(c.tema))), azar = lista => lista.filter(p => conocidos.has(Number(p.dato.tema)));
    // Lo que ya se recuerda con cierta soltura se pide por escrito: cuesta más y fija mejor.
    const tarjetas = lista.map(c => paso((M.data.cards[c.id]?.box ?? 0) >= 2 ? 'escribir' : 'tarjetas', c));
    return [...tarjetas, ...azar(M.rapidas('vf', temas()).map(q => paso('vf', q))).slice(0, 5), ...azar(M.rapidas('huecos', temas()).map(q => paso('huecos', q))).slice(0, 2)];
  }

  // En plena sesión solo se ve la actividad, salvo que el guardado necesite atención.
  function enfocar() {
    const cuenta = window.IPOAccount;
    document.querySelector('main').classList.toggle('mem-en-sesion', !zona.hidden && !cuenta?.conflict && !cuenta?.stale);
  }
  window.addEventListener('ipo-account', enfocar);
  function portada() {
    tecla = null; zona.hidden = true; $('mem-portada').hidden = false; enfocar();
    const e = M.estado(temas()), n = e.pendientes.length;
    $('mem-temas').innerHTML = [['visto', 'Visto en clase'], ...TEMAS.map(t => [String(t), `Tema ${t}`])]
      .map(([v, l]) => `<button type="button" class="pill-tab${v === tema ? ' active' : ''}" aria-pressed="${v === tema}" data-tema="${v}">${l}</button>`).join('');
    const s = M.data.sesion, primera = !Object.keys(M.data.cards).length;
    $('mem-seguir').hidden = !s;
    if (s) $('mem-seguir').innerHTML = `<p style="margin:0"><strong>Tienes una sesión a medias.</strong> ${esc(TITULO[s.tipo])}${s.tema === 'visto' ? '' : ` · Tema ${esc(s.tema)}`}: te quedan ${s.pasos.length}.</p><button type="button" data-seguir-sesion>Continuar</button>`;
    $('mem-hoy').innerHTML = `<div><h2>Repaso de hoy</h2><p class="muted">${n
      ? `${n} concepto${n === 1 ? '' : 's'} para repasar. Unos ${Math.round(Math.min(15, n) * 0.5) + 2} minutos.`
      : primera ? 'Los conceptos aparecen aquí cuando los aprendes en la lección de cada tema.'
      : `Nada pendiente.${e.proxima ? ` El próximo repaso es el ${esc(FECHA_LARGA.format(desdeISO(e.proxima)))}.` : ''}`}</p></div>` +
      (n ? '<button type="button" data-iniciar="hoy">Empezar</button>' : `<a class="button${primera ? '' : ' secondary'}" href="${tema === 'visto' ? 'temas.html' : `leccion.html?tema=${tema}`}">Aprender conceptos</a>`);
    const bat = temas().map(M.bateria), suma = k => bat.reduce((n, b) => n + b[k], 0);
    $('mem-fondo').innerHTML = `<div><h2>Repaso a fondo</h2><p class="muted">33 ejercicios mezclados. Primero lo que fallas y lo que no has visto. Llevas ${suma('bien')} de ${suma('total')}${suma('mal') ? `, con ${suma('mal')} por corregir` : ''}.</p></div><button type="button" class="secondary" data-iniciar="fondo">Empezar</button>`;
    $('mem-tipos').innerHTML = Object.entries(NOMBRES).map(([tipo, [nombre, texto]]) => {
      const vacio = (tipo === 'ordenar' || tipo === 'clasificar') && !de(tipo).length;
      return `<button type="button" class="tile mem-tipo" data-iniciar="${tipo}"${vacio ? ' disabled' : ''}><strong>${nombre}</strong><span>${vacio ? 'Este tema no tiene.' : texto}</span></button>`;
    }).join('');
    $('mem-dominio').innerHTML = temas().map(t => {
      const s = M.estado([t]), b = M.bateria(t);
      return `<li><span>Tema ${t} · ${esc(TEMAS_CURSO[t].titulo)}</span><progress max="${b.total}" value="${b.bien}" aria-label="Batería acertada del tema ${t}"></progress><small class="muted">${b.bien} de ${b.total} ejercicios${b.mal ? ` · ${b.mal} por corregir` : ''}<br>${s.dominadas} de ${s.todas.length} conceptos afianzados</small></li>`;
    }).join('');
  }
  function iniciar(tipo) {
    cerrarAnterior();
    pasos = tipo === 'hoy' ? crearHoy() : CREAR[tipo]();
    if (!pasos.length) return portada();
    hechos = aciertos = intentos = 0; fallados = new Map();
    abrir(tipo);
  }
  function seguir() {
    const s = M.data.sesion; if (!s) return portada();
    tema = s.tema; pasos = s.pasos.map(deRef).filter(Boolean);
    ({ hechos, aciertos, intentos } = s); fallados = new Map(s.fallados);
    abrir(s.tipo);
  }
  function abrir(tipo) {
    zona.dataset.tipo = tipo;
    $('mem-portada').hidden = true; zona.hidden = false; enfocar();
    mostrar();
  }
  function mostrar() {
    tecla = null;
    if (!pasos.length) return final();
    guardarSesion();
    const { tipo, dato } = pasos[0];
    zona.innerHTML = `<div class="test-position"><span>${NOMBRES[tipo][0]} · ${hechos + 1} de ${hechos + pasos.length}</span>` +
      `<progress value="${hechos}" max="${hechos + pasos.length}" aria-label="Progreso de la sesión"></progress>` +
      '<button type="button" class="ghost btn-reset" data-salir>Salir</button></div>' +
      `<section class="card question-card" id="mem-card"></section>`;
    PINTAR[tipo]($('mem-card'), dato);
    const foco = $('mem-card').querySelector('[data-foco]');
    foco?.focus({ preventScroll: true });
    if (zona.getBoundingClientRect().top < 70) zona.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  const avanzar = () => { pasos.shift(); hechos++; mostrar(); };
  const contar = ok => { intentos++; if (ok) aciertos++; };
  const ficha = c => `<div class="question-meta"><span class="badge">Tema ${c.tema}</span>${c.pagina ? `<span class="badge">pág. ${c.pagina}</span>` : ''}</div>`;
  const cuando = (c, nota) => {
    const hoy = M.hoyISO(), d = Math.round((desdeISO(M.siguiente(M.data.cards[c.id], nota, hoy).due) - desdeISO(hoy)) / 864e5);
    return d === 0 ? 'otra vez hoy' : d === 1 ? 'mañana' : `en ${d} días`;
  };
  function anotar(c, nota) {
    contar(nota === 2); if (nota === 0) fallados.set(c.id, c);
    M.puntuar(c.id, nota);
    // Lo olvidado vuelve unas tarjetas después, dentro de la misma sesión.
    if (nota === 0) pasos.splice(Math.min(4, pasos.length), 0, paso('tarjetas', c));
    avanzar();
  }
  const boton = (texto, atributos = '') => `<div class="gen-actions"><button type="button" ${atributos}>${texto}</button></div>`;
  const continuar = card => {
    card.insertAdjacentHTML('beforeend', boton('Continuar', 'data-seguir'));
    const b = card.querySelector('[data-seguir]'); b.onclick = avanzar; b.focus({ preventScroll: true });
    b.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  };

  // Verdadero o falso y Completar: una pregunta, unas opciones y el porqué.
  function pintarRapida(card, q) {
    const esVF = q.opciones[0] === 'Verdadero';
    const orden = esVF ? [0, 1] : mezclar(q.opciones.map((_, n) => n));
    card.innerHTML = ficha(q) + `<h2 class="mem-pregunta">${esc(q.texto).replace('___', '<span class="mem-hueco" role="img" aria-label="hueco"></span>')}</h2>` +
      `<div class="mem-grupos${esVF ? ' mem-vf' : ''}">${orden.map((o, n) => `<button type="button" class="mem-ficha" data-opcion="${o}"${n ? '' : ' data-foco'}>${esc(q.opciones[o])}</button>`).join('')}</div><p id="mem-aviso" role="status"></p>`;
    const botones = [...card.querySelectorAll('[data-opcion]')];
    const elegir = b => {
      if (!b || b.disabled) return;
      tecla = null;
      const ok = Number(b.dataset.opcion) === q.correcta;
      contar(ok); M.responder(q.id, ok);
      if (!ok) fallados.set(q.id, { termino: esVF ? `${q.texto} ${q.opciones[q.correcta]}` : q.opciones[0], def: q.porque });
      botones.forEach(x => { x.disabled = true; if (Number(x.dataset.opcion) === q.correcta) x.classList.add('es-ok'); else if (x === b) x.classList.add('es-mal'); });
      $('mem-aviso').innerHTML = `<strong>${ok ? '✓ Correcto.' : '✗ Incorrecto.'}</strong> ${esc(q.porque)}`;
      continuar(card);
    };
    botones.forEach(b => { b.onclick = () => elegir(b); });
    tecla = e => {
      const letra = esVF ? { v: 0, f: 1 }[e.key.toLowerCase()] : undefined;
      if (letra !== undefined) elegir(botones[letra]); else if (/^[1-4]$/.test(e.key)) elegir(botones[Number(e.key) - 1]);
    };
  }

  /* Como en el examen: se contesta todo seguido, se puede dejar en blanco y un fallo resta un acierto. */
  function pintarSimulacro(card, { preguntas, respuestas }) {
    const total = preguntas.length;
    card.innerHTML = `<h2 class="mem-pregunta">Simulacro de verdadero o falso</h2><p class="muted">Cada fallo quita un acierto. Si dudas, puedes dejarla en blanco: pulsa otra vez tu respuesta para quitarla.</p>
      <ol class="sim-lista">${preguntas.map((q, n) => `<li><p id="sim-${n}">${esc(q.texto)}</p><div class="mem-grupos mem-vf" role="group" aria-labelledby="sim-${n}">${q.opciones.map((o, k) => `<button type="button" class="mem-ficha" data-n="${n}" data-r="${k}" aria-pressed="${respuestas[q.id] === k}">${o}</button>`).join('')}</div></li>`).join('')}</ol>
      <p id="sim-cuenta" class="muted" role="status"></p><div class="gen-actions"><button type="button" id="sim-corregir">Corregir</button></div>`;
    const cuenta = () => { const n = Object.keys(respuestas).length; $('sim-cuenta').textContent = `${n} de ${total} contestadas${n < total ? `, ${total - n} en blanco` : ''}.`; };
    cuenta();
    card.querySelector('.sim-lista').onclick = e => {
      const b = e.target.closest('[data-r]'); if (!b || b.disabled) return;
      const id = preguntas[b.dataset.n].id, r = Number(b.dataset.r);
      if (respuestas[id] === r) delete respuestas[id]; else respuestas[id] = r;
      b.parentElement.querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-pressed', respuestas[id] === Number(x.dataset.r)));
      guardarSesion(); cuenta();
    };
    $('sim-corregir').onclick = () => {
      let bien = 0, mal = 0;
      card.querySelectorAll('.sim-lista li').forEach((li, n) => {
        const q = preguntas[n], r = respuestas[q.id], ok = r === q.correcta;
        contar(ok);
        if (r !== undefined) { M.responder(q.id, ok); if (ok) bien++; else mal++; }
        if (!ok) fallados.set(q.id, { termino: `${q.texto} ${q.opciones[q.correcta]}`, def: q.porque });
        li.querySelectorAll('[data-r]').forEach(b => { b.disabled = true; if (Number(b.dataset.r) === q.correcta) b.classList.add('es-ok'); else if (Number(b.dataset.r) === r) b.classList.add('es-mal'); });
        li.insertAdjacentHTML('beforeend', `<p class="sim-porque"><strong>${ok ? '✓' : r === undefined ? 'En blanco.' : '✗'}</strong> ${esc(q.porque)} <span class="muted">(p. ${q.pagina})</span></p>`);
      });
      const nota = (Math.max(0, bien - mal) / total * 10).toLocaleString('es', { maximumFractionDigits: 1 });
      card.querySelector('.mem-pregunta').textContent = `Nota: ${nota} sobre 10`;
      card.querySelector('.mem-pregunta + p').textContent = `${bien} bien, ${mal} mal y ${total - bien - mal} en blanco. ${bien} − ${mal} = ${bien - mal} de ${total}.`;
      $('sim-cuenta').remove(); $('sim-corregir').parentElement.remove();
      continuar(card);
      card.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
  }

  const PINTAR = {
    simulacro: pintarSimulacro,
    tarjetas(card, c) {
      const [pregunta, respuesta, puntos] = c.tarjeta;
      card.innerHTML = ficha(c) + `<h2 class="mem-pregunta">${esc(pregunta)}</h2><p class="muted" id="mem-pista">Respóndela con tus palabras antes de mirar.</p>` +
        '<div id="mem-reverso" aria-live="polite"></div><div class="gen-actions" id="mem-acciones"><button type="button" data-foco data-girar>Ver respuesta</button><span class="kbd-hint">Espacio: ver · 1–3: valorar</span></div>';
      const girar = () => {
        $('mem-pista').hidden = true;
        $('mem-reverso').innerHTML = `<p class="mem-definicion">${esc(respuesta)}</p><ul class="mem-puntos">${puntos.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`;
        $('mem-acciones').innerHTML = ['No la sabía', 'Dudé', 'La sabía'].map((t, n) =>
          `<button type="button" class="secondary mem-nota" data-nota="${n}">${t}<small>${cuando(c, n)}</small></button>`).join('');
        $('mem-acciones').className = 'mem-notas';
        card.querySelectorAll('[data-nota]').forEach(b => { b.onclick = () => anotar(c, Number(b.dataset.nota)); });
        tecla = e => { if (['1', '2', '3'].includes(e.key)) anotar(c, Number(e.key) - 1); };
      };
      card.querySelector('[data-girar]').onclick = girar;
    },
    escribir(card, c) {
      card.innerHTML = ficha(c) + `<h2 class="mem-pregunta">${esc(c.def)}</h2><form id="mem-form"><label for="mem-texto" class="muted">¿Qué término es?</label>` +
        '<input id="mem-texto" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-foco><div class="gen-actions"><button type="submit">Comprobar</button><button type="button" class="ghost" id="mem-nose">No me acuerdo</button></div></form><div id="mem-reverso" aria-live="polite"></div>';
      const resolver = texto => {
        const ok = M.coincide(texto, c);
        $('mem-texto').disabled = true; card.querySelector('.gen-actions').remove();
        $('mem-reverso').innerHTML = `<p class="instant-banner ${ok ? 'is-correct' : 'is-wrong'}">${ok ? '✓ ' : '✗ Era: '}${esc(c.termino)}</p><ul class="mem-puntos">${c.tarjeta[2].map(p => `<li>${esc(p)}</li>`).join('')}</ul>` +
          '<div class="gen-actions"><button type="button" id="mem-ok">Continuar</button>' + (!ok && texto.trim() ? '<button type="button" class="ghost" id="mem-valia">Mi respuesta también valía</button>' : '') + '</div>';
        $('mem-ok').onclick = () => anotar(c, ok ? 2 : 0);
        if ($('mem-valia')) $('mem-valia').onclick = () => anotar(c, 2);
        $('mem-ok').focus({ preventScroll: true });
      };
      $('mem-form').onsubmit = e => { e.preventDefault(); if ($('mem-texto').value.trim() && !$('mem-texto').disabled) resolver($('mem-texto').value); };
      $('mem-nose').onclick = () => resolver('');
    },
    vf: pintarRapida,
    huecos: pintarRapida,
    intruso: pintarRapida,
    // Une conceptos con su definición (lista) o las parejas propias de una actividad.
    relacionar(card, dato) {
      const propia = !Array.isArray(dato);
      const lista = propia ? mezclar(dato.parejas).map(([termino, def]) => ({ id: `${dato.id}|${termino}`, termino, def })) : dato;
      const columna = (campo, orden) => orden.map(c => `<button type="button" class="mem-ficha" data-campo="${campo}" data-id="${esc(c.id)}" aria-pressed="false">${esc(c[campo])}</button>`).join('');
      card.innerHTML = (propia ? `<div class="question-meta"><span class="badge">Tema ${dato.tema}</span></div>` : '') + `<h2 class="mem-pregunta">${propia ? esc(dato.titulo) : 'Une cada término con su definición'}</h2>` +
        `<div class="mem-parejas"><div>${columna('termino', lista)}</div><div>${columna('def', mezclar(lista))}</div></div><p id="mem-aviso" role="status" class="muted">Toca uno de la izquierda y después su pareja.</p>`;
      let elegida = null, quedan = lista.length; const errados = new Set();
      const soltar = () => { elegida?.setAttribute('aria-pressed', 'false'); elegida = null; };
      card.querySelector('.mem-parejas').onclick = e => {
        const b = e.target.closest('.mem-ficha'); if (!b || b.disabled) return;
        if (b === elegida) return soltar();
        if (!elegida || elegida.dataset.campo === b.dataset.campo) { soltar(); elegida = b; b.setAttribute('aria-pressed', 'true'); return; }
        const otra = elegida; soltar();
        if (otra.dataset.id === b.dataset.id) {
          const c = lista.find(x => x.id === b.dataset.id);
          contar(!errados.has(c.id));
          [otra, b].forEach(x => { x.disabled = true; x.classList.add('es-ok'); });
          $('mem-aviso').textContent = `✓ ${c.termino}`;
          if (!--quedan) { if (propia) M.responder(dato.id, !errados.size); continuar(card); }
          return;
        }
        const c = lista.find(x => x.id === (b.dataset.campo === 'termino' ? b : otra).dataset.id);
        // Un fallo aquí devuelve el concepto al repaso; acertar no lo sube, porque reconocer es más fácil que recordar.
        if (!errados.has(c.id)) { errados.add(c.id); fallados.set(c.id, c); if (!propia) M.puntuar(c.id, 0); }
        [otra, b].forEach(x => { x.classList.add('es-mal'); setTimeout(() => x.classList.remove('es-mal'), 600); });
        $('mem-aviso').textContent = `✗ Esa no es la pareja de «${c.termino}». Prueba otra.`;
      };
    },
    clasificar(card, a) {
      const items = mezclar(a.items); let i = 0, limpio = true;
      const pintar = () => {
        const [texto, grupo] = items[i];
        card.innerHTML = `<div class="question-meta"><span class="badge">Tema ${a.tema}</span><span class="muted">Caso ${i + 1} de ${items.length}</span></div><p class="muted" style="margin:14px 0 4px;">${esc(a.titulo)}</p><h2 class="mem-pregunta">${esc(texto)}</h2>` +
          `<div class="mem-grupos">${a.grupos.map((g, n) => `<button type="button" class="mem-ficha" data-grupo="${n}"${n ? '' : ' data-foco'}>${esc(g)}</button>`).join('')}</div><p id="mem-aviso" role="status" class="muted"></p>`;
        const elegir = n => {
          const botones = [...card.querySelectorAll('[data-grupo]')]; if (!botones[n] || botones[n].disabled) return;
          tecla = null; contar(n === grupo);
          if (n !== grupo) { limpio = false; fallados.set(`${a.id}|${texto}`, { termino: texto, def: a.grupos[grupo] }); }
          botones.forEach((b, k) => { b.disabled = true; if (k === grupo) b.classList.add('es-ok'); else if (k === n) b.classList.add('es-mal'); });
          $('mem-aviso').textContent = n === grupo ? '✓ Correcto' : `✗ Es «${a.grupos[grupo]}»`;
          if (++i === items.length) { M.responder(a.id, limpio); return continuar(card); }
          card.insertAdjacentHTML('beforeend', boton('Siguiente caso', 'data-caso'));
          const b = card.querySelector('[data-caso]');
          b.onclick = () => { pintar(); card.querySelector('[data-foco]').focus({ preventScroll: true }); };
          b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        };
        card.querySelectorAll('[data-grupo]').forEach(b => { b.onclick = () => elegir(Number(b.dataset.grupo)); });
        tecla = e => { if (/^[1-4]$/.test(e.key)) elegir(Number(e.key) - 1); };
      };
      pintar();
    },
    ordenar(card, a) {
      let puesto = 0, fallo = false, limpio = true;
      let orden = mezclar(a.pasos); if (orden.every((p, n) => p === a.pasos[n])) orden.reverse();
      card.innerHTML = `<div class="question-meta"><span class="badge">Tema ${a.tema}</span></div><h2 class="mem-pregunta">${esc(a.titulo)}</h2><ol class="mem-orden" id="mem-orden"></ol>` +
        `<div class="mem-grupos">${orden.map((p, n) => `<button type="button" class="mem-ficha" data-paso="${a.pasos.indexOf(p)}"${n ? '' : ' data-foco'}>${esc(p)}</button>`).join('')}</div><p id="mem-aviso" role="status" class="muted">Toca el que va primero.</p>`;
      card.querySelector('.mem-grupos').onclick = e => {
        const b = e.target.closest('[data-paso]'); if (!b) return;
        if (Number(b.dataset.paso) !== puesto) {
          fallo = true; limpio = false; fallados.set(a.id, { termino: a.titulo, def: a.pasos.join(' → ') }); b.classList.add('es-mal'); setTimeout(() => b.classList.remove('es-mal'), 600);
          $('mem-aviso').textContent = `✗ «${b.textContent}» no va en el puesto ${puesto + 1}.`; return;
        }
        contar(!fallo); fallo = false; puesto++;
        const siguiente = b.nextElementSibling || b.previousElementSibling;
        $('mem-orden').insertAdjacentHTML('beforeend', `<li>${esc(b.textContent)}</li>`); b.remove();
        if (puesto === a.pasos.length) { M.responder(a.id, limpio); $('mem-aviso').textContent = '✓ Orden completo'; continuar(card); }
        else { $('mem-aviso').textContent = `¿Cuál va en el puesto ${puesto + 1}?`; siguiente?.focus({ preventScroll: true }); }
      };
    }
  };

  function final() {
    M.registrar({ tipo: zona.dataset.tipo, tema, aciertos, intentos });
    const e = M.estado(temas()), t = tema === 'visto' ? null : Number(tema), sig = IPOAcademia.siguiente(t);
    zona.innerHTML = `<section class="card question-card" tabindex="-1" id="mem-card"><h2>${esc(TITULO[zona.dataset.tipo])}: ${aciertos} de ${intentos} a la primera</h2>` +
      (fallados.size ? `<h3>Para fijarte</h3><ul class="mem-fallos">${[...fallados.values()].map(c => `<li><strong>${esc(c.termino)}</strong>: ${esc(c.def)}</li>`).join('')}</ul>` : aciertos === intentos ? '<p>Sin fallos.</p>' : '') +
      `<p class="muted" role="status">${M.storageOK ? 'Resultado guardado en tu progreso.' + (e.pendientes.length ? ` Te queda${e.pendientes.length === 1 ? '' : 'n'} ${e.pendientes.length} por repasar hoy.` : e.proxima ? ` Próximo repaso: ${esc(FECHA_LARGA.format(desdeISO(e.proxima)))}.` : '') : 'No se ha podido guardar el resultado. Recarga la página antes de seguir.'}</p>` +
      `<div class="actions">${sig ? `<a class="button" href="${sig.href}">Siguiente: ${esc(sig.titulo)}</a>` : ''}<button type="button" class="secondary" data-iniciar="${esc(zona.dataset.tipo)}">Repetir</button><button type="button" class="ghost" data-salir>Volver a Memorizar</button></div></section>`;
    $('mem-card').focus({ preventScroll: true });
  }
  $('mem-temas').onclick = e => { const b = e.target.closest('[data-tema]'); if (b) { tema = b.dataset.tema; portada(); } };
  document.querySelector('main').addEventListener('click', e => {
    const b = e.target.closest('[data-iniciar],[data-salir],[data-seguir-sesion]'); if (!b) return;
    if ('seguirSesion' in b.dataset) seguir(); else if (b.dataset.iniciar) iniciar(b.dataset.iniciar); else { portada(); window.scrollTo({ top: 0, behavior: 'instant' }); }
  });
  window.addEventListener('keydown', e => {
    if (!tecla || e.ctrlKey || e.metaKey || e.altKey || e.repeat || ['INPUT', 'SELECT'].includes(document.activeElement.tagName)) return;
    tecla(e);
  });
  portada();
  // Enlaces directos desde Hoy y Temas: memorizar.html?tema=4&empezar=practica
  const directo = new URLSearchParams(location.search).get('empezar');
  if (directo === 'hoy' || CREAR[directo]) {
    history.replaceState(null, '', location.pathname + (tema === 'visto' ? '' : `?tema=${tema}`));
    if (M.data.sesion?.tipo === directo && M.data.sesion.tema === tema) seguir(); else iniciar(directo);
  }
})();
