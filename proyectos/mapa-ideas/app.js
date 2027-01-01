import { ESTADOS, dia, estado, toca, marcador, leerRespaldo } from './modelo.js';

const $ = (id) => document.getElementById(id);
const CLAVE = 'mapa-ideas.v1'; // los datos viven solo en este navegador
let ideas = [];
let elegida = null;
try {
  const guardado = localStorage.getItem(CLAVE);
  if (guardado) ideas = leerRespaldo(guardado);
} catch {
  $('aviso').textContent = 'No pude leer lo guardado. No captures nada todavía: avísale a Claude.';
  $('nueva').querySelector('button').disabled = true;
}

const guardar = () => { localStorage.setItem(CLAVE, JSON.stringify(ideas)); pintar(); };
const el = (tag, texto, props = {}) => Object.assign(document.createElement(tag), { textContent: texto, ...props });

function pintar() {
  const ahora = Date.now();
  const cuadros = ideas.map((idea, i) => {
    const e = ESTADOS[estado(idea)];
    const b = el('button', e.signo, { type: 'button', className: 'cuadro' });
    b.style.background = e.color;
    b.setAttribute('aria-label', `${idea.titulo}: ${e.nombre}`);
    b.setAttribute('aria-pressed', String(i === elegida));
    b.title = idea.titulo;
    if (toca(idea, ahora)) b.classList.add('toca');
    b.onclick = () => { elegida = i; pintar(); $('detalle').scrollIntoView({ block: 'nearest' }); };
    return b;
  });
  $('cuadros').replaceChildren(...cuadros);
  $('cuenta').textContent = `${ideas.length} de 365 cuadritos`;

  const m = marcador(ideas);
  $('paulette').textContent = m.paulette;
  $('claude').textContent = m.claude;
  $('otras').textContent = `Otras respuestas: ${m.otras} · Sin revisión descansada: ${m.sinDato} · Apagadas por cansancio que revivieron: ${m.revivieron}`;

  const idea = ideas[elegida];
  $('detalle').hidden = !idea;
  if (!idea) return;
  $('titulo').textContent = idea.titulo;
  $('problema').textContent = idea.problema ? `Resuelve: ${idea.problema}` : '';
  $('historia').replaceChildren(
    el('li', `${dia(idea.creada)} · nació (energía ${idea.energia}, emoción ${idea.emocion})`),
    ...idea.revisiones.map((r) =>
      el('li', `${dia(r.cuando)} · ${ESTADOS[r.estado].nombre} (energía ${r.energia})${r.nota ? ` · ${r.nota}` : ''}`)),
  );
}

$('nueva').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const titulo = f.get('titulo').trim();
  if (!titulo) return;
  ideas.push({ titulo, problema: f.get('problema').trim(), energia: Number(f.get('energia')), emocion: Number(f.get('emocion')), creada: Date.now(), revisiones: [] });
  e.target.reset();
  guardar();
});

$('revision').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  ideas[elegida].revisiones.push({ cuando: Date.now(), estado: f.get('estado'), energia: Number(f.get('energia')), nota: f.get('nota').trim() });
  e.target.reset();
  guardar();
});

for (const [clave, e] of Object.entries(ESTADOS)) {
  const li = el('li', ` ${e.nombre}`);
  const muestra = el('span', e.signo, { className: 'muestra' });
  muestra.style.background = e.color;
  li.prepend(muestra);
  $('leyenda').append(li);
  if (clave !== 'nueva') $('estado').append(el('option', e.nombre, { value: clave }));
}

$('exportar').onclick = () => {
  const a = el('a', '', { href: URL.createObjectURL(new Blob([JSON.stringify(ideas)], { type: 'application/json' })), download: `mapa-ideas-${dia(Date.now())}.json` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

$('importar').onchange = async (e) => {
  const archivo = e.target.files[0];
  if (!archivo) return;
  try {
    const nuevas = leerRespaldo(await archivo.text());
    if (ideas.length && !confirm(`Esto reemplaza tus ${ideas.length} ideas por las ${nuevas.length} del respaldo. ¿Va?`)) return;
    ideas = nuevas;
    elegida = null;
    $('nueva').querySelector('button').disabled = false;
    $('aviso').textContent = 'Respaldo cargado.';
    guardar();
  } catch (error) {
    $('aviso').textContent = error.message;
  } finally {
    e.target.value = '';
  }
};

pintar();
