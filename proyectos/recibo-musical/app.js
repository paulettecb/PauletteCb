import { reproducciones, top, lista } from './datos.js';

const $ = (id) => document.getElementById(id);
const lienzo = $('recibo');
const ctx = lienzo.getContext('2d');
const ANCHO = 420;
const MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";
const PERIODOS = { 30: 'ULTIMOS 30 DIAS', 180: 'ULTIMOS 6 MESES', 365: 'ULTIMO AÑO', 0: 'DESDE SIEMPRE' };

const EJEMPLO = [
  { nombre: 'Canción de ejemplo', detalle: 'Artista uno', veces: 42, ms: 0 },
  { nombre: 'Paseo con Kenna', detalle: 'Artista dos', veces: 31, ms: 0 },
  { nombre: 'Hiperfoco a las 3 am', detalle: 'Artista tres', veces: 27, ms: 0 },
];

let historial = null; // reproducciones del CSV; nunca sale del navegador

function estado() {
  const cuantos = Number($('cuantos').value);
  if (historial) {
    const dias = Number($('periodo').value);
    // El periodo se cuenta desde la última escucha del archivo, no desde hoy:
    // la exportación de Apple puede llegar con días de retraso.
    const ultima = historial.reduce((max, r) => (r.fecha > max ? r.fecha : max), '');
    let desde = null;
    if (dias && ultima) {
      const d = new Date(`${ultima}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() - (dias - 1));
      desde = d.toISOString().slice(0, 10);
    }
    return { filas: top(historial, { por: $('por').value, desde, cuantos }), periodo: PERIODOS[dias] };
  }
  const pegado = lista($('pegado').value, cuantos);
  return pegado.length
    ? { filas: pegado, periodo: 'MI SELECCION' }
    : { filas: EJEMPLO, periodo: 'EJEMPLO' };
}

const minutos = (ms) => {
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

function recortar(texto, ancho) {
  if (ctx.measureText(texto).width <= ancho) return texto;
  const letras = [...texto];
  while (letras.length && ctx.measureText(`${letras.join('')}…`).width > ancho) letras.pop();
  return `${letras.join('')}…`;
}

function dibujar() {
  const { filas, periodo } = estado();
  const conTiempo = filas.some((f) => f.ms > 0);
  const conVeces = filas.some((f) => f.veces !== null);
  const alto = 400 + filas.length * 40;
  const escala = 3;
  lienzo.width = ANCHO * escala;
  lienzo.height = alto * escala;
  ctx.scale(escala, escala);

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, ANCHO, alto);
  ctx.fillStyle = '#2A2933';
  ctx.textBaseline = 'alphabetic';

  let y = 58;
  const centro = (t, fuente) => { ctx.font = fuente; ctx.textAlign = 'center'; ctx.fillText(recortar(t, ANCHO - 48), ANCHO / 2, y); };
  const linea = () => {
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#2A2933';
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(ANCHO - 24, y);
    ctx.stroke();
    ctx.restore();
  };
  const par = (a, b, fuente = `13px ${MONO}`) => {
    ctx.font = fuente;
    ctx.textAlign = 'right';
    ctx.fillText(b, ANCHO - 24, y);
    const libre = ANCHO - 60 - ctx.measureText(b).width;
    ctx.textAlign = 'left';
    ctx.fillText(recortar(a, libre), 24, y);
  };

  centro('Recibo musical', "500 38px Friendship, cursive"); y += 26;
  centro(periodo, `bold 13px ${MONO}`); y += 20;
  const nombre = $('nombre').value.trim();
  centro(`CLIENTE: ${(nombre || 'ANONIMO').toUpperCase()}`, `12px ${MONO}`); y += 18;
  centro(new Date().toLocaleDateString('es-MX', { dateStyle: 'long' }).toUpperCase(), `12px ${MONO}`); y += 18;
  linea(); y += 22;
  par(`#   ${!historial || $('por').value === 'canciones' ? 'CANCION' : 'ARTISTA'}`, conTiempo ? 'TIEMPO' : '', `bold 13px ${MONO}`); y += 12;
  linea(); y += 24;

  filas.forEach((f, i) => {
    const num = String(i + 1).padStart(2, '0');
    par(`${num}  ${f.nombre.toUpperCase()}`, conTiempo ? minutos(f.ms) : '');
    y += 16;
    ctx.font = `11px ${MONO}`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#75737F';
    const cola = f.veces !== null ? `  x${f.veces}` : '';
    if (f.detalle || cola) ctx.fillText(recortar(f.detalle, 300 - ctx.measureText(cola).width) + cola, 56, y);
    ctx.fillStyle = '#2A2933';
    y += 24;
  });

  linea(); y += 22;
  par('ARTICULOS', String(filas.length)); y += 20;
  if (conVeces) { par('REPRODUCCIONES', String(filas.reduce((s, f) => s + (f.veces ?? 0), 0))); y += 20; }
  if (conTiempo) { par('TOTAL (MIN)', minutos(filas.reduce((s, f) => s + f.ms, 0)), `bold 14px ${MONO}`); y += 20; }
  linea(); y += 26;
  centro('¡GRACIAS POR ESCUCHAR!', `bold 13px ${MONO}`); y += 14;

  // Código de barras decorativo, derivado del contenido.
  let semilla = [...filas.map((f) => f.nombre).join('')].reduce((s, c) => (s * 31 + c.codePointAt(0)) >>> 0, 7);
  for (let x = 90; x < ANCHO - 90; ) {
    semilla = (semilla * 1103515245 + 12345) >>> 0;
    const w = 1 + ((semilla >>> 16) % 4);
    ctx.fillRect(x, y, w, 38);
    x += w + 2;
  }
  y += 56;
  centro('paulettecb.com', `12px ${MONO}`);

  const resumen = filas.map((f, i) => `${i + 1}. ${f.nombre}${f.detalle ? ` de ${f.detalle}` : ''}`).join('; ');
  lienzo.setAttribute('aria-label', `Recibo, ${periodo.toLowerCase()}: ${resumen || 'sin canciones en este periodo'}`);
}

$('archivo').addEventListener('change', async (e) => {
  const archivo = e.target.files[0];
  if (!archivo) return;
  $('aviso').textContent = 'Leyendo…';
  try {
    const leidas = reproducciones(await archivo.text());
    if (!leidas.length) throw new Error('El archivo no trae reproducciones.');
    historial = leidas;
    $('aviso').textContent = `Listo: ${leidas.length} registros leídos en tu navegador.`;
  } catch (error) {
    historial = null;
    $('aviso').textContent = error.message;
  }
  $('filtros').disabled = !historial;
  dibujar();
});

$('pegado').addEventListener('input', () => {
  historial = null;
  $('archivo').value = '';
  $('aviso').textContent = '';
  $('filtros').disabled = true;
  dibujar();
});

for (const id of ['periodo', 'por', 'cuantos', 'nombre']) $(id).addEventListener('input', dibujar);

$('descargar').addEventListener('click', () => {
  lienzo.toBlob((blob) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'recibo-musical.png';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
});

dibujar();
document.fonts.load("500 38px Friendship").then(dibujar);
