export const routes = [
	{ origin: 'Sorocaba', destination: 'Sao Paulo', distance: 102 },
	{ origin: 'Campinas', destination: 'Sao Paulo', distance: 96 },
	{ origin: 'Sorocaba', destination: 'Campinas', distance: 87 },
	{ origin: 'Sao Paulo', destination: 'Santos', distance: 72 },
	{ origin: 'Jundiai', destination: 'Sao Paulo', distance: 58 },
	{ origin: 'Campinas', destination: 'Jundiai', distance: 43 },
];

const normalize = (value) => value.trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function findRoute(origin, destination) {
	const normalizedOrigin = normalize(origin);
	const normalizedDestination = normalize(destination);
	return routes.find((route) => (
		normalize(route.origin) === normalizedOrigin
			&& normalize(route.destination) === normalizedDestination
	));
}

export function getDistance(origin, destination) {
	const route = findRoute(origin, destination);
	return route ? route.distance : null;
}
