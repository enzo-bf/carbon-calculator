import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateEmission, getEmissionLevel } from '../js/calculator.js';

test('calcula emissao com distancia e fator', () => {
  assert.equal(calculateEmission(102, 0.192), 19.584);
});

test('classifica emissao por nivel', () => {
  assert.equal(getEmissionLevel(8), 'low');
  assert.equal(getEmissionLevel(25), 'medium');
  assert.equal(getEmissionLevel(60), 'high');
});

test('rejeita distancia invalida', () => {
  assert.throws(() => calculateEmission(-1, 0.192));
});
