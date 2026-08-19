import { calculateEmission, getEmissionLevel } from '../calculator.js';
import { VEHICLES } from '../config.js';

export function calculateVehicleEmission(distance, vehicleId) {
	const vehicle = VEHICLES[vehicleId];
	if (!vehicle) throw new Error('Tipo de veiculo invalido.');
	const emission = calculateEmission(distance, vehicle.factor);
	const level = getEmissionLevel(emission);
	return { emission, factor: vehicle.factor, vehicle: vehicle.label, level, levelLabel: level === 'low' ? 'Baixa emissao' : level === 'medium' ? 'Media emissao' : 'Alta emissao' };
}