export function formatNumber(value, digits = 2) {
	return new Intl.NumberFormat('pt-BR', {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits,
	}).format(value);
}

export function showMessage(element, message, type = 'error') {
	element.textContent = message;
	element.dataset.type = type;
	element.hidden = false;
}

export function hideMessage(element) {
	element.hidden = true;
	element.textContent = '';
}

export function renderResult(elements, result) {
	elements.distance.textContent = `${formatNumber(result.distance, 0)} km`;
	elements.factor.textContent = `${formatNumber(result.factor, 3)} kg CO2/km`;
	elements.emission.textContent = `${formatNumber(result.emission)} kg CO2`;
	elements.vehicle.textContent = result.vehicle;
	elements.level.textContent = result.levelLabel;
	elements.level.dataset.level = result.level;
	elements.empty.hidden = true;
	elements.content.hidden = false;
}

export function renderHistory(element, history, onSelect, onDelete) {
	element.replaceChildren();
	if (!history.length) {
		const empty = document.createElement('p');
		empty.className = 'history-empty';
		empty.textContent = 'Suas simulacoes recentes aparecerao aqui.';
		element.append(empty);
		return;
	}
	history.forEach((item) => {
		const itemElement = document.createElement('div');
		itemElement.className = 'history-item';
		itemElement.innerHTML = `<button class="history-select" type="button"><span><strong>${item.origin} - ${item.destination}</strong><small>${item.vehicle} · ${formatNumber(item.distance, 0)} km${item.date ? ` · ${new Date(item.date).toLocaleDateString('pt-BR')}` : ''}</small></span><b>${formatNumber(item.emission)} kg</b></button><button class="history-delete" type="button" aria-label="Excluir simulacao">&times;</button>`;
		itemElement.querySelector('.history-select').addEventListener('click', () => onSelect(item));
		itemElement.querySelector('.history-delete').addEventListener('click', () => onDelete(item));
		element.append(itemElement);
	});
}
