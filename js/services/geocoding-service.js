import { APP_CONFIG } from '../config.js';

export async function getCoordinates(address, fetchImplementation = globalThis.fetch) {
	if (!address?.trim()) throw new Error('Informe um endereco para geocodificar.');
	if (APP_CONFIG.useMockData || !APP_CONFIG.apiEnabled) {
		throw new Error('Geocodificacao real desabilitada.');
	}
	if (typeof fetchImplementation !== 'function') throw new Error('Fetch indisponivel.');

	const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(address)}`;
	const response = await fetchWithTimeout(url, { headers: { Accept: 'application/json' } }, fetchImplementation);
	if (!response.ok) throw new Error(`Erro HTTP na geocodificacao: ${response.status}`);
	const results = await response.json();
	if (!results.length) throw new Error('Endereco nao encontrado.');
	return { latitude: Number(results[0].lat), longitude: Number(results[0].lon) };
}

async function fetchWithTimeout(url, options, fetchImplementation) {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), APP_CONFIG.requestTimeoutMs);
	try {
		return await fetchImplementation(url, { ...options, signal: controller.signal });
	} catch (error) {
		if (error.name === 'AbortError') throw new Error('A requisicao excedeu o tempo limite.');
		throw error;
	} finally {
		clearTimeout(timeout);
	}
}