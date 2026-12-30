'use strict';
/* Independiente del DOM y del proveedor de transporte, para probar aislamiento,
   restauración y conflictos con dos dispositivos. */
window.crearCuentaIPO = ({ api, storage, domains, notify = () => {}, interacted = () => true, schedule = setTimeout, cancel = clearTimeout }) => {
  const keys = ['ipo_tests_v1', 'ipo_competencias_v1', 'ipo_conceptos_v1',
    'ipo_uja_progress_v2', 'ipo_tema_profesor_override', 'ipo_calendario_v2',
    'ipo_cal_sync_v1', 'ipo_plan_estudio_v1', 'ipo_recordatorios_v1', 'ipo_cortas_v1', 'ipo_memoria_v1', 'ipo_examen_v1'];
  const MAX_PENDING = 10, RETRY_MS = [5000, 15000, 30000, 60000];
  const STALE = 'El progreso cambió en otra pestaña. Recarga esta página para continuar con la versión más reciente.';
  const emptyCache = () => ({ revision: '', pending: [], values: {}, dirty: false });
  let user = null, cache = emptyCache(), ready = false;
  let timer, inflight = null, conflict = false, writes = 0, retries = 0;
  // lastRaw / seen: lo último que ESTA página leyó o escribió. Si el
  // almacenamiento ya no coincide, otra pestaña guardó algo más reciente.
  let lastRaw = null, stale = false, localOK = true;
  const seen = new Map();
  // Entre startCached() y verify() se estudia con la copia local sin enviar nada.
  // edited: el estudiante ya ha guardado algo suyo en ese rato.
  let verifying = false, edited = false, cleanAtStart = false;
  let status = 'Comprobando tu cuenta…';
  const announce = text => { status = text; notify(); };
  const permitted = email => domains.includes('*') || domains.includes(String(email || '').toLowerCase().split('@')[1]);
  const cacheKey = () => `ipo_cuenta_datos_v1:${user.id}`;
  const clean = values => Object.fromEntries(keys.filter(k => typeof values?.[k] === 'string').map(k => [k, values[k]]));
  const same = (a, b) => keys.every(k => (a[k] ?? null) === (b[k] ?? null));
  const newRevision = () => globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  function checkStale() {
    if (stale || !ready) return stale;
    try {
      stale = user ? storage.getItem(cacheKey()) !== lastRaw
        : [...seen].some(([key, value]) => storage.getItem(key) !== value);
    } catch (_) { return false; }
    if (stale) { cancel(timer); announce(STALE); }
    return stale;
  }
  function persist() {
    if (checkStale()) return;
    const raw = JSON.stringify(cache);
    try { storage.setItem(cacheKey(), raw); lastRaw = raw; localOK = true; }
    catch (_) { localOK = false; }
  }
  const announceSaved = text => announce(localOK ? text
    : `${text} No se puede guardar una copia local: mantén la página abierta hasta sincronizar.`);
  function checkKey(key) { if (!keys.includes(key)) throw new Error('Clave de estudio no permitida'); }
  function checkReady() { if (!ready) throw new Error('La cuenta todavía no está disponible'); }
  const cloud = () => api.read();
  function queue(delay = 1200) {
    cancel(timer);
    timer = schedule(() => { void flush(); }, delay);
  }
  function loadCache() {
    let saved;
    cache = emptyCache();
    lastRaw = storage.getItem(cacheKey());
    try { saved = JSON.parse(lastRaw || 'null'); } catch (_) {}
    if (!saved || typeof saved.revision !== 'string') return false;
    cache = { revision: saved.revision, pending: Array.isArray(saved.pending) ? saved.pending : [],
      values: clean(saved.values), dirty: Boolean(saved.dirty) };
    return true;
  }
  async function start(identity = null) {
    if (!identity) { ready = true; announce('Sin cuenta: el progreso se guarda en este navegador.'); return; }
    if (!identity.email_verified || !identity.sub || !permitted(identity.email)) {
      throw new Error('Conecta un correo institucional admitido y verificado.');
    }
    user = { id: identity.sub, email: identity.email };
    let saved = loadCache(), remote = null;
    try {
      // La página anterior u otra pestaña puede terminar de guardar durante la
      // lectura: en ese caso la respuesta remota ya es antigua y hay que repetirla.
      for (let attempt = 0; attempt < 3; attempt++) {
        const before = lastRaw;
        remote = await cloud();
        saved = loadCache();
        if (lastRaw === before) break;
      }
    } catch (_) {
      saved = loadCache();
      if (!saved) throw new Error('No se pudo recuperar tu progreso de Firebase. Recarga para reintentar la conexión antes de estudiar con esta cuenta.');
      remote = null;
    }
    ready = true;
    if (!remote) {
      announce('Sin conexión con Firebase. Usando tu copia local; los cambios quedan pendientes.');
    } else if (!remote.revision && Object.keys(cache.values).length) {
      // The previous Drive integration used the Google provider UID as its
      // local cache key. When Firestore is empty, carry that cached snapshot
      // over as a pending first write instead of replacing it with emptiness.
      cache.revision = '';
      cache.dirty = true;
      writes++;
      persist();
      announceSaved('Encontré tu copia local anterior. Guardando el progreso en Firebase…');
    } else if (!remote.conflict && (!cache.dirty || same(cache.values, clean(remote.values)))) {
      cache = { revision: remote.revision, pending: [], values: clean(remote.values), dirty: false };
      persist(); announce('Progreso recuperado de Firebase.');
    } else if (remote.conflict || ![cache.revision, ...cache.pending].includes(remote.revision)) {
      conflict = true; announce('Hay cambios en otro dispositivo. Tu copia local se conserva: descárgala antes de recuperar el progreso guardado.');
    } else {
      // Misma revisión, o una escritura nuestra cuya respuesta no llegó a leerse.
      announce('Hay cambios locales pendientes de sincronizar.');
    }
    if (cache.dirty && !conflict) queue();
  }
  /* Empieza con la copia local de la última cuenta, sin esperar a la red.
     Devuelve false si no hay copia: entonces toca start(). */
  function startCached(identity) {
    user = { id: identity.sub, email: identity.email };
    if (!loadCache()) { user = null; return false; }
    ready = verifying = true; edited = false; cleanAtStart = !cache.dirty;
    announce(cache.dirty ? 'Hay cambios locales pendientes de sincronizar.' : 'Progreso guardado en este navegador.');
    return true;
  }
  /* Comprueba sesión y nube después de startCached(). Devuelve 'reload' si lo que
     se ve ya no vale: es otra cuenta, o hay progreso más reciente. */
  async function verify(identity) {
    if (!identity || identity.sub !== user.id || !identity.email_verified || !permitted(identity.email)) return 'reload';
    user.email = identity.email;
    let remote = null;
    try { remote = await cloud(); } catch (_) {}
    const done = () => { verifying = false; if (cache.dirty && !conflict && !stale) queue(); return 'ok'; };
    // Otra pestaña guardó mientras tanto: su copia es la buena.
    if (checkStale()) { verifying = false; return edited ? 'ok' : 'reload'; }
    if (!remote) {
      announce('Sin conexión con Firebase. Usando tu copia local; los cambios quedan pendientes.');
      return done();
    }
    const remoteValues = clean(remote.values), equal = same(cache.values, remoteValues);
    if (!remote.revision && Object.keys(cache.values).length) {
      cache.revision = ''; cache.dirty = true; writes++; persist();
      return done();
    }
    if (!remote.conflict && equal) {
      cache = { revision: remote.revision, pending: [], values: remoteValues, dirty: false };
      persist(); announceSaved('Progreso guardado en Firebase.');
      return done();
    }
    if (!remote.conflict && [cache.revision, ...cache.pending].includes(remote.revision)) return done();
    if (!remote.conflict && cleanAtStart && !edited) {
      // Solo hay cambios de otro dispositivo; lo que la página guardó al abrirse no cuenta.
      cache = { revision: remote.revision, pending: [], values: remoteValues, dirty: false };
      persist();
      if (localOK) { verifying = false; return 'reload'; }
    }
    conflict = true; verifying = false;
    announce('Hay cambios en otro dispositivo. Tu copia local se conserva: descárgala antes de recuperar el progreso guardado.');
    return 'ok';
  }
  function write(key, value) {
    checkReady(); checkKey(key);
    const next = value === null ? null : String(value);
    if (checkStale()) throw new Error(STALE);
    if (!user) {
      if (next === null) storage.removeItem(key); else storage.setItem(key, next);
      seen.set(key, next);
      return;
    }
    if (conflict) throw new Error('Resuelve el conflicto antes de seguir guardando');
    if ((cache.values[key] ?? null) === next) return;
    if (next === null) delete cache.values[key]; else cache.values[key] = next;
    cache.dirty = true; writes++; retries = 0;
    if (verifying && interacted()) edited = true;
    persist();
    queue();
    announceSaved('Cambios pendientes de sincronizar…');
  }
  function read(key) {
    checkReady(); checkKey(key);
    if (user) return cache.values[key] ?? null;
    const value = storage.getItem(key);
    if (!seen.has(key)) seen.set(key, value);
    return value;
  }
  async function flush() {
    if (inflight) await inflight;
    if (inflight) return inflight;
    if (verifying || !ready || !user || !cache.dirty || conflict || checkStale()) return;
    inflight = send();
    try { await inflight; } finally { inflight = null; }
    if (cache.dirty && !conflict && !stale && !retries) queue();
  }
  async function send() {
    cancel(timer);
    const version = writes, values = { ...cache.values }, revision = newRevision();
    const accepted = [cache.revision, ...cache.pending];
    // Anotar la revisión ANTES de enviarla: si se cambia de página a mitad del
    // guardado, la siguiente la reconoce como propia y no como otro dispositivo.
    cache.pending = [...cache.pending, revision].slice(-MAX_PENDING);
    persist();
    announce('Guardando tu progreso…');
    try {
      const data = await api.write(cache.revision, values, { revision, accepted });
      cache.revision = data.revision; cache.pending = [];
      cache.dirty = writes !== version; retries = 0;
      persist();
      if (!stale) announceSaved(cache.dirty ? 'Quedan cambios pendientes de sincronizar…' : 'Progreso guardado en Firebase.');
    } catch (error) {
      if (checkStale()) return;
      if (error.conflict) {
        conflict = true;
        announce('Hay cambios en otro dispositivo. Descarga tu copia local y recupera el progreso guardado para continuar.');
        return;
      }
      const permanent = ['permission-denied', 'unauthenticated', 'invalid-argument'].includes(error.code);
      const delay = RETRY_MS[Math.min(retries++, RETRY_MS.length - 1)];
      if (!permanent) queue(delay);
      announceSaved(permanent
        ? `Firebase rechazó el guardado (${error.code}). Tus cambios siguen pendientes en este navegador.`
        : 'No se pudo sincronizar. Tus cambios siguen pendientes y se reintentará automáticamente.');
    }
  }
  async function restoreCloud() {
    if (!user || inflight) throw new Error('Espera a que termine el guardado');
    const remote = await cloud();
    // Elección explícita: sustituye también lo que haya dejado otra pestaña.
    lastRaw = storage.getItem(cacheKey()); stale = false; conflict = false;
    cache = { revision: remote.revision, pending: [], values: clean(remote.values), dirty: Boolean(remote.conflict) };
    // Guardar una nueva revisión después de elegir la versión remota.
    writes++; persist();
    if (cache.dirty) await flush();
  }
  async function importGuest() {
    if (!user || conflict) throw new Error('Inicia sesión y resuelve los conflictos antes de importar');
    if (checkStale()) throw new Error(STALE);
    if (Object.keys(cache.values).length) throw new Error('Tu cuenta ya tiene datos. La importación no reemplaza un progreso existente.');
    const values = guestValues();
    if (!Object.keys(values).length) throw new Error('No hay progreso local que importar');
    cache.values = values; cache.dirty = true; writes++; persist();
    await flush();
  }
  function guestValues() {
    const values = {};
    keys.forEach(k => { const value = storage.getItem(k); if (value !== null) values[k] = value; });
    return values;
  }
  async function logout() {
    await flush();
    if (checkStale() && storage.getItem(cacheKey()) !== null) throw new Error(STALE);
    if (cache.dirty) throw new Error('Quedan cambios sin guardar. Reintenta la sincronización antes de cerrar sesión.');
    // Retirar también la copia del equipo compartido después de guardar.
    if (user) storage.removeItem(cacheKey());
    user = null; ready = false; cache = emptyCache();
  }
  return { keys, start, startCached, verify, flush, restoreCloud, importGuest, logout, permitted, checkStale,
    storage: { getItem: read,
      setItem: write, removeItem: key => write(key, null) },
    snapshot: () => ({ version: 1, values: ready && !user ? guestValues() : { ...cache.values }, revision: cache.revision }),
    get user() { return user; }, get ready() { return ready; }, get dirty() { return cache.dirty; },
    get conflict() { return conflict; }, get status() { return status; },
    get stale() { return stale; }, get localOK() { return localOK; }
  };
};
