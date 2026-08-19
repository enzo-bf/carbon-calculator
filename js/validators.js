export function validateRouteInput(origin, destination) {
  if (!origin?.trim() || !destination?.trim()) {
    return { valid: false, message: 'Informe origem e destino para continuar.' };
  }
  if (origin.trim().toLocaleLowerCase() === destination.trim().toLocaleLowerCase()) {
    return { valid: false, message: 'Origem e destino precisam ser diferentes.' };
  }
  return { valid: true };
}
