import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reproducciones, top, lista, leerCSV } from '../datos.js';

// Datos inventados.
const DIARIO = `Track Description,Date Played,Play Count,Play Duration Milliseconds
"Grupo A - Uno, dos",20261201,3,600000
Grupo A - Tres,20260101,9,90000
"Grupo B - Di ""hola""",20261215,5,100000
"Grupo A - Uno, dos",20261220,4,700000
`;

test('CSV con comas y comillas dentro del campo', () => {
  assert.equal(leerCSV(DIARIO)[3][0], 'Grupo B - Di "hola"');
});

test('top de canciones filtra por periodo y suma', () => {
  const t = top(reproducciones(DIARIO), { desde: '2026-12-01' });
  assert.deepEqual(t.map((f) => [f.nombre, f.veces]), [['Uno, dos', 7], ['Di "hola"', 5]]);
});

test('top de artistas', () => {
  const t = top(reproducciones(DIARIO), { por: 'artistas' });
  assert.deepEqual(t.map((f) => [f.nombre, f.veces]), [['Grupo A', 16], ['Grupo B', 5]]);
});

test('Play Activity: solo eventos de fin y sin saltos', () => {
  const csv = `Song Name,Artist Name,Event Type,Event Start Timestamp,Play Duration Milliseconds
X,Y,PLAY_START,2026-12-01T10:00:00Z,
X,Y,PLAY_END,2026-12-01T10:00:00Z,200000
X,Y,PLAY_END,2026-12-02T10:00:00Z,5000
`;
  assert.deepEqual(top(reproducciones(csv)).map((f) => [f.veces, f.ms]), [[1, 200000]]);
});

test('archivo que no es el historial', () => {
  assert.throws(() => reproducciones('a,b\n1,2\n'), /No reconozco/);
});

test('lista pegada', () => {
  assert.deepEqual(lista('1. Canción - Artista x12\n\nSola', 5), [
    { nombre: 'Canción', detalle: 'Artista', veces: 12, ms: 0 },
    { nombre: 'Sola', detalle: '', veces: null, ms: 0 },
  ]);
});
