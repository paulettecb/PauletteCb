import { test } from 'node:test';
import assert from 'node:assert/strict';
import { marcador, toca, estado, leerRespaldo } from '../modelo.js';

const idea = (...rev) => ({ titulo: 'x', creada: 0, revisiones: rev.map(([e, energia], i) => ({ estado: e, energia, cuando: i })) });

test('las revisiones cansadas no cuentan en el marcador', () => {
  const m = marcador([idea(['regreso', 2], ['nojala', 1]), idea(['nojala', 3]), idea(['nojala', 1])]);
  assert.deepEqual([m.paulette, m.claude, m.sinDato], [1, 1, 1]);
});

test('revivió: apagada cansada y viva descansada', () => {
  assert.equal(marcador([idea(['nojala', 1], ['sigo', 2])]).revivieron, 1);
});

test('toca revisar a los 7 días, salvo si ya cumplió', () => {
  assert.equal(estado(idea()), 'nueva');
  assert.equal(toca(idea(), 7 * 86400000), true);
  assert.equal(toca(idea(), 86400000), false);
  assert.equal(toca(idea(['cumplio', 2]), 30 * 86400000), false);
});

test('respaldo inválido se rechaza', () => {
  assert.throws(() => leerRespaldo('[{"titulo":1}]'));
  assert.equal(leerRespaldo(JSON.stringify([idea(['sigo', 2])])).length, 1);
});
