import test from 'node:test';
import assert from 'node:assert/strict';
import { findRoute, getDistance } from '../js/route-data.js';

test('encontra rota mockada sem diferenciar maiusculas', () => {
  assert.equal(getDistance('sorocaba', 'sao paulo'), 102);
});

test('retorna indefinido para rota inexistente', () => {
  assert.equal(findRoute('Santos', 'Campinas'), undefined);
  assert.equal(getDistance('Santos', 'Campinas'), null);
});
