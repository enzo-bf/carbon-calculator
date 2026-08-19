import vehicleFactors from '../assets/data/vehicle-factors.js';

export const VEHICLES = Object.fromEntries(vehicleFactors.map((vehicle) => [
	vehicle.id,
	{ label: vehicle.name, factor: vehicle.factor },
]));

export const APP_CONFIG = {
	historyStorageKey: 'carbon-calculator-history',
	maxHistoryItems: 8,
	locale: 'pt-BR',
	useMockData: true,
	apiEnabled: false,
	apiBaseUrl: '',
	openRouteApiKey: '',
	requestTimeoutMs: 8000,
};
