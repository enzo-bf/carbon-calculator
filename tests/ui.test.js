import test from 'node:test';
import assert from 'node:assert/strict';
import { validateRouteInput } from '../js/validators.js';
import { formatDate, safeParse } from '../js/helpers.js';

test('valida entradas da rota', () => {
	assert.equal(validateRouteInput('', 'Sao Paulo').valid, false);
	assert.equal(validateRouteInput('Sorocaba', 'Sorocaba').valid, false);
	assert.equal(validateRouteInput('Sorocaba', 'Sao Paulo').valid, true);
});

test('helpers formatam data e recuperam JSON invalido com fallback', () => {
	assert.match(formatDate(new Date(2026, 7, 19, 12)), /19\/08\/2026/);
	assert.deepEqual(safeParse('{"ok":true}'), { ok: true });
	assert.deepEqual(safeParse('invalido', []), []);
});