import { APP_CONFIG } from '../config.js';
import { findRoute } from '../route-data.js';
import { routeWithApi } from '../api/carbon-api.js';
import { getCoordinates } from './geocoding-service.js';

export async function getRouteDistance(origin, destination, fetchImplementation = globalThis.fetch) {
	if (APP_CONFIG.useMockData || !APP_CONFIG.apiEnabled) {
		const route = findRoute(origin, destination);
		if (!route) throw new Error('Rota nao encontrada nos dados simulados.');
		return { distance: route.distance, source: 'mock', fallback: false };
	}

	try {
		if (APP_CONFIG.apiBaseUrl) {
			const backendRoute = await routeWithApi({ origin, destination });
			return { distance: backendRoute.distance, source: 'api', fallback: false };
		}
		const [originCoordinates, destinationCoordinates] = await Promise.all([
			getCoordinates(origin, fetchImplementation),
			getCoordinates(destination, fetchImplementation),
		]);
		const coordinates = `${originCoordinates.longitude},${originCoordinates.latitude};${destinationCoordinates.longitude},${destinationCoordinates.latitude}`;
		const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=false`;
		const response = await fetchImplementation(url);
		if (!response.ok) throw new Error(`Erro HTTP na rota: ${response.status}`);
		const data = await response.json();
		if (!data.routes?.[0]) throw new Error('Nenhuma rota encontrada.');
		return { distance: data.routes[0].distance / 1000, source: 'api', fallback: false };
	} catch (error) {
		const route = findRoute(origin, destination);
		if (!route) throw error;
		return { distance: route.distance, source: 'mock', fallback: true, warning: `API indisponivel: ${error.message}` };
	}
}