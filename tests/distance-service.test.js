import test from 'node:test';
import assert from 'node:assert/strict';
import { getDistance, validateManualDistance } from '../js/services/distance-service.js';

test('retorna distancia manual valida', async () => {
	const result = await getDistance({ mode: 'manual', distance: '12.5' });
	assert.deepEqual(result, { distance: 12.5, source: 'manual', fallback: false });
});

test('rejeita distancia manual vazia, zero ou negativa', () => {
	assert.throws(() => validateManualDistance(''), /maior que zero/);
	assert.throws(() => validateManualDistance(0), /maior que zero/);
	assert.throws(() => validateManualDistance(-2), /maior que zero/);
});

test('mantem rota simulada como fonte padrao', async () => {
	const result = await getDistance({ mode: 'mock', origin: 'Sorocaba', destination: 'Sao Paulo' });
	assert.equal(result.distance, 102);
	assert.equal(result.source, 'mock');
});