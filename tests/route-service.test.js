import test from 'node:test';
import assert from 'node:assert/strict';
import { getRouteDistance } from '../js/services/route-service.js';

test('route service usa mock por padrao', async () => {
	const result = await getRouteDistance('Sorocaba', 'Sao Paulo');
	assert.deepEqual(result, { distance: 102, source: 'mock', fallback: false });
});

test('route service informa rota mock inexistente', async () => {
	await assert.rejects(() => getRouteDistance('Santos', 'Campinas'), /Rota nao encontrada/);
});