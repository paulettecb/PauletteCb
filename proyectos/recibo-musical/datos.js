// Lectura de datos del recibo: puro (sin DOM), se prueba con node --test.

/** CSV con comillas, comas y saltos de línea dentro de un campo. */
export function leerCSV(texto) {
  const filas = [];
  let fila = [], campo = '', comillas = false;
  const t = texto.replace(/^\uFEFF/, '');
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (comillas) {
      if (c !== '"') campo += c;
      else if (t[i + 1] === '"') { campo += '"'; i++; }
      else comillas = false;
    } else if (c === '"' && campo === '') comillas = true;
    else if (c === ',') { fila.push(campo); campo = ''; }
    else if (c === '\n') { fila.push(campo.replace(/\r$/, '')); filas.push(fila); fila = []; campo = ''; }
    else campo += c;
  }
  if (campo !== '' || fila.length) { fila.push(campo.replace(/\r$/, '')); filas.push(fila); }
  return filas;
}

/** "20261231", "2026-12-31T10:00:00Z" → "2026-12-31"; lo demás → null. */
export function fecha(valor = '') {
  const m = String(valor).trim().match(/^(\d{4})-?(\d{2})-?(\d{2})/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

/** "Artista - Canción" → { artista, cancion }. */
function partir(descripcion) {
  const i = descripcion.indexOf(' - ');
  return i < 0
    ? { artista: '', cancion: descripcion.trim() }
    : { artista: descripcion.slice(0, i).trim(), cancion: descripcion.slice(i + 3).trim() };
}

/**
 * Convierte un CSV del historial de Apple en reproducciones
 * [{ cancion, artista, fecha, veces, ms }].
 */
export function reproducciones(texto) {
  const [cabecera = [], ...filas] = leerCSV(texto);
  const nombres = cabecera.map((n) => n.trim().toLowerCase());
  const col = (...opciones) => opciones.map((o) => nombres.indexOf(o)).find((i) => i >= 0) ?? -1;

  const descripcion = col('track description');
  const cancion = col('song name', 'track name');
  if (descripcion < 0 && cancion < 0) {
    throw new Error('No reconozco este archivo: no trae columna "Track Description" ni "Song Name".');
  }
  const artista = col('artist name', 'container artist name');
  const cuando = col('date played', 'event start timestamp', 'event end timestamp');
  const veces = col('play count');
  const ms = col('play duration milliseconds');
  const tipo = col('event type');

  const salida = [];
  for (const f of filas) {
    // Play Activity trae eventos de inicio y de fin: solo el fin cuenta.
    if (tipo >= 0 && f[tipo] && f[tipo] !== 'PLAY_END') continue;
    const base = descripcion >= 0
      ? partir(f[descripcion] ?? '')
      : { cancion: (f[cancion] ?? '').trim(), artista: (f[artista] ?? '').trim() };
    if (!base.cancion) continue;
    const duro = Math.max(0, Number(f[ms]) || 0);
    let n = veces >= 0 ? Math.max(0, Number(f[veces]) || 0) : 1;
    // Sin "Play Count", menos de 30 s es un salto, no una escucha.
    if (veces < 0 && ms >= 0 && duro < 30000) n = 0;
    if (!n) continue;
    salida.push({ ...base, fecha: cuando >= 0 ? fecha(f[cuando]) : null, veces: n, ms: duro });
  }
  return salida;
}

/** Top de canciones o artistas. `desde` es "AAAA-MM-DD" o null (todo). */
export function top(lista, { por = 'canciones', desde = null, cuantos = 10 } = {}) {
  const grupos = new Map();
  for (const r of lista) {
    if (desde && (!r.fecha || r.fecha < desde)) continue;
    const nombre = por === 'artistas' ? r.artista : r.cancion;
    if (!nombre) continue;
    const detalle = por === 'artistas' ? '' : r.artista;
    const clave = `${nombre}\u0000${detalle}`.toLowerCase();
    const g = grupos.get(clave) ?? { nombre, detalle, veces: 0, ms: 0 };
    g.veces += r.veces;
    g.ms += r.ms;
    grupos.set(clave, g);
  }
  return [...grupos.values()]
    .sort((a, b) => b.veces - a.veces || b.ms - a.ms || a.nombre.localeCompare(b.nombre))
    .slice(0, cuantos);
}

/** Una canción por renglón: "Canción - Artista" y, opcional, "x12" al final. */
export function lista(texto, cuantos = 20) {
  return texto.split('\n').map((r) => r.trim()).filter(Boolean).slice(0, cuantos).map((renglon) => {
    const m = renglon.match(/^(.*?)\s+[x×]\s?(\d+)$/i);
    const limpio = (m ? m[1] : renglon).replace(/^\d{1,2}[.)]\s+/, '');
    const i = limpio.lastIndexOf(' - ');
    return {
      nombre: i < 0 ? limpio : limpio.slice(0, i).trim(),
      detalle: i < 0 ? '' : limpio.slice(i + 3).trim(),
      veces: m ? Number(m[2]) : null,
      ms: 0,
    };
  });
}
