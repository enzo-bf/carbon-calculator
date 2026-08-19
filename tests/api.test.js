import test from 'node:test';
import assert from 'node:assert/strict';
import { request } from '../js/api/carbon-api.js';

 test('api client rejeita API desabilitada sem fazer request', async () => {
	await assert.rejects(() => request('/health', {}, () => { throw new Error('nao deveria chamar'); }), /API desabilitada/);
});
