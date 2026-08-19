import { APP_CONFIG } from '../config.js';
import { getDistance as getMockDistance } from '../route-data.js';
import { getRouteDistance } from './route-service.js';

export function validateManualDistance(distance) {
	const value = Number(distance);
	if (!Number.isFinite(value) || value <= 0) {
		throw new Error('Informe uma distancia maior que zero.');
	}
	return value;
}

export async function getDistance({ mode = 'mock', origin = '', destination = '', distance = '' } = {}) {
	if (mode === 'manual') {
		return { distance: validateManualDistance(distance), source: 'manual', fallback: false };
	}

	if (!APP_CONFIG.useMockData && APP_CONFIG.apiEnabled) {
		return getRouteDistance(origin, destination);
	}
	const value = getMockDistance(origin, destination);
	if (value === null) throw new Error('Rota nao encontrada nos dados simulados.');
	return { distance: value, source: 'mock', fallback: false };
}