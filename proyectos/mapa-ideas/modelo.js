// Mapa de ideas: reglas del estudio (puro, sin DOM).
// Las reglas se fijan ANTES de juntar datos; si cambian, que quede en git.

export const ESTADOS = {
  nueva:    { nombre: 'Sin revisar',                 color: '#E4E2E6', signo: '·' },
  sigo:     { nombre: 'Sigo en ella',                color: '#AEB8E2', signo: '▶' },
  cumplio:  { nombre: 'Ya me dio lo que quería',     color: '#CFE8DA', signo: '✓' },
  nojala:   { nombre: 'Ya no me jala',               color: '#F7C9DE', signo: 'P' }, // teoría de Paulette
  regreso:  { nombre: 'Quiero, pero no sé regresar', color: '#F8DCC9', signo: 'C' }, // teoría de Claude
  cansada:  { nombre: 'No sé, estoy cansada',        color: '#E2D6F0', signo: '?' },
};

const DIA = 86400000;
export const dia = (ms) => {
  const d = new Date(ms);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export const ultima = (idea) => idea.revisiones.at(-1);
export const estado = (idea) => ultima(idea)?.estado ?? 'nueva';

/** Toca revisar a los 7 días de la última vez, salvo lo que ya cumplió. */
export const toca = (idea, ahora) =>
  estado(idea) !== 'cumplio' && ahora - (ultima(idea)?.cuando ?? idea.creada) >= 7 * DIA;

/**
 * Marcador: solo cuentan las revisiones hechas con energía (2 o 3).
 * De cada idea manda la más reciente de esas.
 */
export function marcador(ideas) {
  const m = { paulette: 0, claude: 0, otras: 0, sinDato: 0, revivieron: 0 };
  for (const idea of ideas) {
    const firmes = idea.revisiones.filter((r) => r.energia >= 2 && r.estado !== 'cansada');
    const r = firmes.at(-1);
    if (!r) m.sinDato++;
    else if (r.estado === 'nojala') m.paulette++;
    else if (r.estado === 'regreso') m.claude++;
    else m.otras++;
    // Apagada estando cansada y viva otra vez ya descansada.
    const baja = idea.revisiones.findIndex((x) => x.energia === 1 && ['nojala', 'cansada'].includes(x.estado));
    if (baja >= 0 && idea.revisiones.slice(baja + 1).some((x) => x.energia >= 2 && x.estado === 'sigo')) m.revivieron++;
  }
  return m;
}

/** Valida un respaldo antes de reemplazar los datos. */
export function leerRespaldo(texto) {
  const ideas = JSON.parse(texto);
  const ok = Array.isArray(ideas) && ideas.every((i) =>
    i && typeof i.titulo === 'string' && Number.isFinite(i.creada) && Array.isArray(i.revisiones) &&
    i.revisiones.every((r) => r && Object.hasOwn(ESTADOS, r.estado) && Number.isFinite(r.cuando)));
  if (!ok) throw new Error('Ese archivo no es un respaldo del mapa.');
  return ideas;
}
