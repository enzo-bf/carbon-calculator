import { APP_CONFIG, VEHICLES } from './config.js';
import { getDistance } from './services/distance-service.js';
import { calculateVehicleEmission } from './services/emission-service.js';
import { hideMessage, renderHistory, renderResult, showMessage } from './ui.js';

const form = document.querySelector('#calculator-form');
const message = document.querySelector('#form-message');
const resultElements = {
	empty: document.querySelector('#result-empty'), content: document.querySelector('#result-content'),
	distance: document.querySelector('#result-distance'), factor: document.querySelector('#result-factor'),
	emission: document.querySelector('#result-emission'), vehicle: document.querySelector('#result-vehicle'), level: document.querySelector('#result-level'),
};
const historyList = document.querySelector('#history-list');
const clearHistoryButton = document.querySelector('#clear-history');
const exportHistoryButton = document.querySelector('#export-history');
const calculationMode = document.querySelectorAll('input[name="calculation-mode"]');
const routeFields = document.querySelector('.route-fields');
const manualDistanceField = document.querySelector('#manual-distance-field');
const vehicleOptions = document.querySelector('#vehicle-options');
const calculateButton = document.querySelector('#calculate-button');
const toast = document.querySelector('#toast');
const metrics = { emission: document.querySelector('#metric-emission'), distance: document.querySelector('#metric-distance'), vehicle: document.querySelector('#metric-vehicle'), level: document.querySelector('#metric-level') };

let history = readHistory();
let chart;

function saveHistory() { localStorage.setItem(APP_CONFIG.historyStorageKey, JSON.stringify(history)); }

function readHistory() {
	try {
		const stored = JSON.parse(localStorage.getItem(APP_CONFIG.historyStorageKey) || '[]');
		return Array.isArray(stored) ? stored.map((item) => ({
			...item,
			id: item.id || crypto.randomUUID(),
			date: item.date || new Date(0).toISOString(),
			vehicleKey: item.vehicleKey || Object.keys(VEHICLES).find((key) => VEHICLES[key].label === item.vehicle) || 'car',
		})).sort((first, second) => new Date(second.date) - new Date(first.date)) : [];
	} catch { return []; }
}

function updateHistory() {
	renderHistory(historyList, history, selectHistoryItem, deleteHistoryItem);
	clearHistoryButton.hidden = history.length === 0;
	exportHistoryButton.hidden = history.length === 0;
	updateChart();
}

function deleteHistoryItem(item) {
	history = history.filter((entry) => entry.id !== item.id);
	saveHistory();
	updateHistory();
	showToast('Simulacao excluida.');
}

function selectHistoryItem(item) {
	form.origin.value = item.origin;
	form.destination.value = item.destination;
	if (item.vehicleKey) form.vehicle.value = item.vehicleKey;
	if (item.mode === 'manual') {
		form.elements['calculation-mode'].value = 'manual';
		form.elements['manual-distance'].value = item.distance;
	} else {
		form.elements['calculation-mode'].value = 'mock';
	}
	updateCalculationMode();
	renderResult(resultElements, item);
	updateMetrics(item);
}

function updateMetrics(result) {
	metrics.emission.textContent = `${result.emission.toLocaleString(APP_CONFIG.locale, { maximumFractionDigits: 2 })} kg`;
	metrics.distance.textContent = `${result.distance} km`;
	metrics.vehicle.textContent = result.vehicle;
	metrics.level.textContent = result.levelLabel;
	metrics.level.dataset.level = result.level;
}

function populateVehicles() {
	vehicleOptions.replaceChildren();
	Object.entries(VEHICLES).forEach(([id, vehicle], index) => {
		const label = document.createElement('label');
		label.innerHTML = `<input type="radio" name="vehicle" value="${id}" ${index === 0 ? 'checked' : ''}><span>${vehicle.label}<small>${vehicle.factor.toLocaleString(APP_CONFIG.locale, { minimumFractionDigits: 3 })} kg/km</small></span>`;
		vehicleOptions.append(label);
	});
}

function updateCalculationMode() {
	const isManual = form.elements['calculation-mode'].value === 'manual';
	routeFields.hidden = isManual;
	manualDistanceField.hidden = !isManual;
	form.origin.required = !isManual;
	form.destination.required = !isManual;
}

function setLoading(isLoading) {
	calculateButton.disabled = isLoading;
	calculateButton.classList.toggle('is-loading', isLoading);
	calculateButton.querySelector('.button-label').textContent = isLoading ? 'Calculando...' : 'Calcular emissao';
}

function showToast(text, type = 'success') {
	toast.textContent = text;
	toast.dataset.type = type;
	toast.hidden = false;
	clearTimeout(showToast.timeout);
	showToast.timeout = setTimeout(() => { toast.hidden = true; }, 3500);
}

function updateChart() {
	const canvas = document.querySelector('#emissions-chart');
	if (!canvas || typeof Chart === 'undefined') return;
	chart?.destroy();
	const records = [...history].reverse();
	chart = new Chart(canvas, { type: 'line', data: { labels: records.map((item) => item.date ? new Date(item.date).toLocaleDateString(APP_CONFIG.locale) : '-'), datasets: [{ data: records.map((item) => item.emission), borderColor: '#39a86b', backgroundColor: 'rgba(57, 168, 107, .12)', fill: true, tension: .35, pointRadius: 3 }] }, options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#e7eee9' } }, x: { grid: { display: false } } } } });
}

calculationMode.forEach((input) => input.addEventListener('change', updateCalculationMode));

form.addEventListener('submit', async (event) => {
	event.preventDefault();
	setLoading(true);
	const origin = form.origin.value.trim();
	const destination = form.destination.value.trim();
	const vehicleKey = form.vehicle.value;
	const mode = form.elements['calculation-mode'].value;
	try {
		if (mode === 'mock' && (!origin || !destination)) throw new Error('Informe origem e destino para continuar.');
		const distanceResult = await getDistance({ mode, origin, destination, distance: form.elements['manual-distance'].value });
		const emissions = calculateVehicleEmission(distanceResult.distance, vehicleKey);
		const result = { id: crypto.randomUUID(), date: new Date().toISOString(), mode, origin: mode === 'manual' ? 'Distancia manual' : origin, destination: mode === 'manual' ? 'Entrada do usuario' : destination, vehicleKey, distance: distanceResult.distance, ...emissions };
		hideMessage(message);
		renderResult(resultElements, result);
		updateMetrics(result);
		history = [result, ...history.filter((item) => item.id !== result.id)].sort((first, second) => new Date(second.date) - new Date(first.date)).slice(0, APP_CONFIG.maxHistoryItems);
		saveHistory();
		updateHistory();
		showToast(distanceResult.fallback ? `Calculo concluido. ${distanceResult.warning}` : 'Calculo concluido com sucesso.', distanceResult.fallback ? 'warning' : 'success');
	} catch (error) {
		showMessage(message, error.message);
		showToast(error.message, 'error');
	} finally { setLoading(false); }
});

function downloadHistory() {
	const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
	const link = document.createElement('a');
	link.href = URL.createObjectURL(blob);
	link.download = 'carbon-calculator-history.json';
	link.click();
	URL.revokeObjectURL(link.href);
}

clearHistoryButton.addEventListener('click', () => { history = []; saveHistory(); updateHistory(); showToast('Historico removido.'); });
exportHistoryButton.addEventListener('click', downloadHistory);
populateVehicles();
updateCalculationMode();
updateHistory();
