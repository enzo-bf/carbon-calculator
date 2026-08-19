import { APP_CONFIG } from '../config.js';

export async function request(endpoint, options = {}, fetchImplementation = globalThis.fetch) {
	if (!APP_CONFIG.apiEnabled || !APP_CONFIG.apiBaseUrl) throw new Error('API desabilitada.');
	if (typeof fetchImplementation !== 'function') throw new Error('Fetch indisponivel.');
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), APP_CONFIG.requestTimeoutMs);
	try {
		const response = await fetchImplementation(`${APP_CONFIG.apiBaseUrl}${endpoint}`, { ...options, signal: controller.signal, headers: { 'Content-Type': 'application/json', ...options.headers } });
		if (!response.ok) throw new Error(`Erro HTTP da API: ${response.status}`);
		return await response.json();
	} catch (error) {
		if (error.name === 'AbortError') throw new Error('A API excedeu o tempo limite.');
		throw error;
	} finally {
		clearTimeout(timeout);
	}
}

export const calculateWithApi = (payload) => request('/calculate', { method: 'POST', body: JSON.stringify(payload) });
export const routeWithApi = (payload) => request('/route', { method: 'POST', body: JSON.stringify(payload) });
