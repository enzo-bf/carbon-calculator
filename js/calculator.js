export function calculateEmission(distance, factor) {
	const numericDistance = Number(distance);
	const numericFactor = Number(factor);
	if (!Number.isFinite(numericDistance) || numericDistance < 0) {
		throw new Error('A distancia deve ser um numero valido.');
	}
	if (!Number.isFinite(numericFactor) || numericFactor < 0) {
		throw new Error('O fator de emissao deve ser um numero positivo.');
	}
	return numericDistance * numericFactor;
}

export function getEmissionLevel(emission) {
	if (emission <= 10) return 'low';
	if (emission <= 40) return 'medium';
	return 'high';
}
