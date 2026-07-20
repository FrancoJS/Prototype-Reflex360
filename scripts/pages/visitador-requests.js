(function () {
	'use strict';
	var requests = [
		{
			id: 'vr-01',
			type: 'Modificación',
			client: 'Camila Fernanda Rojas Muñoz',
			rut: '16.849.325-7',
			place: 'Consulta',
			date: '10/06/2026',
			status: 'Pendiente',
			detail: 'Correo profesional y teléfono secretaria.',
		},
		{
			id: 'vr-02',
			type: 'Alta',
			client: 'Nicolás Alejandro Vega Fuentes',
			rut: '17.965.284-1',
			place: 'Consulta',
			date: '12/06/2026',
			status: 'Pendiente',
			detail: 'Cliente nuevo para incorporar al cardex.',
		},
		{
			id: 'vr-03',
			type: 'Baja',
			client: 'Farmacia Los Robles',
			rut: '77.203.651-9',
			place: 'Farmacia',
			date: '14/06/2026',
			status: 'Aprobada',
			detail: 'Cierre definitivo del local.',
		},
		{
			id: 'vr-04',
			type: 'Alta',
			client: 'María José Fuentes Araya',
			rut: '18.456.321-0',
			place: 'Consulta',
			date: '06/06/2026',
			status: 'Rechazada',
			detail: 'RUT debe corregirse antes de reenviar la solicitud.',
		},
	];
	var selectedClient = null;
	var requestPage = 1;
	var requestPageSize = 2;
	var requestScope = 'pending';
	function byId(id) {
		return document.getElementById(id);
	}
	function badge(type) {
		return type === 'Alta' ? 'badge--success' : type === 'Baja' ? 'badge--danger' : 'badge--info';
	}
	function escapeHtml(value) {
		return String(value || '').replace(/[&<>'"]/g, function (char) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[char];
		});
	}
	function render() {
		var scopedRequests = requests.filter(function (item) { return requestScope === 'pending' ? item.status === 'Pendiente' : item.status !== 'Pendiente'; });
		byId('request-count').textContent = scopedRequests.length + (requestScope === 'pending' ? ' pendientes' : ' en historial');
		byId('request-count').className = 'badge ' + (requestScope === 'pending' ? 'badge--warning' : 'badge--neutral');
		var pages = Math.max(1, Math.ceil(scopedRequests.length / requestPageSize));
		requestPage = Math.min(requestPage, pages);
		var visibleRequests = scopedRequests.slice((requestPage - 1) * requestPageSize, requestPage * requestPageSize);
		byId('visitador-request-list').innerHTML = visibleRequests
			.map(function (item) {
				return (
					"<article class='data-row request-table-row'><span><span class='badge " +
					badge(item.type) +
					"'>" +
					item.type +
					'</span></span><div><strong>' +
					escapeHtml(item.client) +
					'</strong><small>RUT ' +
					escapeHtml(item.rut) +
					' · ' +
					item.place +
					'</small></div><span>' +
					item.date +
					"</span><span><span class='badge " +
					(item.status === 'Pendiente' ? 'badge--warning' : item.status === 'Aprobada' ? 'badge--success' : 'badge--danger') +
					"'>" +
					item.status +
					'</span></span><span>' +
					escapeHtml(item.detail) +
					'</span></article>'
				);
			})
			.join('');
		byId('requests-pagination').innerHTML =
			'<span>Mostrando ' +
			((requestPage - 1) * requestPageSize + 1) +
			'-' +
			Math.min(requestPage * requestPageSize, scopedRequests.length) +
			' de ' +
			scopedRequests.length +
			" solicitudes</span><div class='pagination-controls'>" +
			Array.apply(null, Array(pages))
				.map(function (_, index) {
					var page = index + 1;
					return "<button class='pagination-button " + (page === requestPage ? 'is-active' : '') + "' type='button' data-request-page='" + page + "'>" + page + '</button>';
				})
				.join('') +
			'</div>';
		byId('requests-pagination').querySelectorAll('[data-request-page]').forEach(function (button) {
			button.addEventListener('click', function () { requestPage = Number(button.getAttribute('data-request-page')); render(); });
		});
	}
	function setBaseFieldsVisible(visible) {
		['request-client-name', 'request-client-rut', 'request-place'].forEach(function (id) {
			var field = byId(id);
			field.closest('label').hidden = !visible;
			field.required = visible;
		});
	}
	function clientSummary(client) {
		return (
			"<section class='request-client-context'><p class='eyebrow'>Cliente seleccionado</p><h3>" +
			escapeHtml(client.name) +
			"</h3><div class='request-client-context__grid'><span>RUT<strong>" +
			escapeHtml(client.rut) +
			'</strong></span><span>Lugar<strong>' +
			escapeHtml(client.place) +
			'</strong></span><span>Institución<strong>' +
			escapeHtml(client.institution) +
			'</strong></span><span>Especialidad<strong>' +
			escapeHtml(client.specialty) +
			"</strong></span><span class='is-wide'>Dirección<strong>" +
			escapeHtml(client.address) +
			', ' +
			escapeHtml(client.city) +
			'</strong></span></div></section>'
		);
	}
	function findMatches(query) {
		var value = query.toLowerCase();
		return window.ReflexMockData.getClients()
			.filter(function (client) {
				return client.name.toLowerCase().indexOf(value) > -1 || client.rut.toLowerCase().indexOf(value) > -1;
			})
			.slice(0, 6);
	}
	function renderMatches(query) {
		var matches = query ? findMatches(query) : [];
		byId('request-client-results').innerHTML = matches
			.map(function (client) {
				return (
					"<button type='button' class='request-client-result' data-client-id='" +
					client.id +
					"'><strong>" +
					escapeHtml(client.name) +
					'</strong><span>RUT ' +
					escapeHtml(client.rut) +
					' · ' +
					client.place +
					'</span></button>'
				);
			})
			.join('');
		byId('request-client-results')
			.querySelectorAll('[data-client-id]')
			.forEach(function (button) {
				button.addEventListener('click', function () {
					selectedClient = window.ReflexMockData.getClient(button.getAttribute('data-client-id'));
					typeFields();
				});
			});
	}
	function selectionBlock() {
		var context = selectedClient ? clientSummary(selectedClient) : '';
		return (
			"<div class='request-client-search'><label><span class='field-label'>Buscar cliente por RUT o nombre</span><input class='field-input' id='request-client-search' type='search' placeholder='Escribe un RUT o nombre completo' autocomplete='off' /></label><div id='request-client-results'></div></div>" +
			context
		);
	}
	function typeFields() {
		var type = byId('request-type').value;
		setBaseFieldsVisible(type === 'Alta');
		if (type === 'Alta') {
			selectedClient = null;
			byId('request-type-fields').innerHTML =
				"<div class='form-grid'><label><span class='field-label'>Categoría</span><select class='field-select'><option>A</option><option>VIP</option></select></label><label><span class='field-label'>Institución</span><input class='field-input' required /></label><label><span class='field-label'>Especialidad</span><input class='field-input' required /></label><label><span class='field-label'>Dirección</span><input class='field-input' required /></label><label><span class='field-label'>Región</span><input class='field-input' required /></label><label><span class='field-label'>Comuna</span><input class='field-input' required /></label></div>";
			return;
		}
		var body = selectionBlock();
		if (selectedClient && type === 'Modificación') {
			body = body.replace(clientSummary(selectedClient), '');
		}
		if (selectedClient && type === 'Baja') {
			body +=
				"<label><span class='field-label'>Motivo de baja</span><textarea class='field-textarea' id='request-reason' required placeholder='Indica el motivo de la baja.'></textarea></label>";
		}
		if (selectedClient && type === 'Modificación') {
			body +=
				"<p class='field-help'>Nombre y RUT se mantienen bloqueados. Modifica los datos necesarios antes de enviar la solicitud.</p><div class='form-grid'><label><span class='field-label'>Nombre completo</span><input class='field-input' value='" +
				escapeHtml(selectedClient.name) +
				"' disabled /></label><label><span class='field-label'>RUT</span><input class='field-input' value='" +
				escapeHtml(selectedClient.rut) +
				"' disabled /></label><label><span class='field-label'>Categoría</span><select class='field-select' id='modify-category'><option" +
				(selectedClient.category === 'A' ? ' selected' : '') +
				'>A</option><option' +
				(selectedClient.category === 'VIP' ? ' selected' : '') +
				">VIP</option></select></label><label><span class='field-label'>Lugar</span><input class='field-input' value='" +
				selectedClient.place +
				"' disabled /></label><label><span class='field-label'>Institución</span><input class='field-input' id='modify-institution' value='" +
				escapeHtml(selectedClient.institution) +
				"' /></label><label><span class='field-label'>Especialidad</span><input class='field-input' id='modify-specialty' value='" +
				escapeHtml(selectedClient.specialty) +
				"' /></label><label class='is-wide'><span class='field-label'>Dirección</span><input class='field-input' id='modify-address' value='" +
				escapeHtml(selectedClient.address) +
				"' /></label><label><span class='field-label'>Ciudad</span><input class='field-input' id='modify-city' value='" +
				escapeHtml(selectedClient.city) +
				"' /></label></div>";
		}
		byId('request-type-fields').innerHTML = body;
		var search = byId('request-client-search');
		if (search) {
			search.addEventListener('input', function () {
				selectedClient = null;
				renderMatches(search.value);
			});
			search.focus();
		}
	}
	function close() {
		byId('request-modal').hidden = true;
		selectedClient = null;
	}
		document.addEventListener('DOMContentLoaded', function () {
		var supervision = window.ReflexSupervision && window.ReflexSupervision.start();
		if (!supervision) { window.ReflexSession.setRole('visitador'); }
		if (supervision) { byId('new-request').hidden = true; }
		render();
		document.querySelectorAll('[data-request-scope]').forEach(function (button) { button.addEventListener('click', function () { requestScope = button.getAttribute('data-request-scope'); requestPage = 1; document.querySelectorAll('[data-request-scope]').forEach(function (item) { item.classList.toggle('is-active', item === button); }); render(); }); });
		typeFields();
		byId('new-request').addEventListener('click', function () {
			selectedClient = null;
			typeFields();
			byId('request-modal').hidden = false;
		});
		byId('request-type').addEventListener('change', function () {
			selectedClient = null;
			typeFields();
		});
		document.querySelectorAll('[data-close-modal]').forEach(function (button) {
			button.addEventListener('click', close);
		});
		byId('request-modal').addEventListener('click', function (event) {
			if (event.target === this) {
				close();
			}
		});
		byId('visitador-request-form').addEventListener('submit', function (event) {
			event.preventDefault();
			var type = byId('request-type').value;
			if (type !== 'Alta' && !selectedClient) {
				byId('toast-region').innerHTML =
					"<div class='toast toast--error'>Busca y selecciona un cliente antes de enviar la solicitud.</div>";
				return;
			}
			var client = selectedClient || {
				name: byId('request-client-name').value,
				rut: byId('request-client-rut').value,
				place: byId('request-place').value,
			};
			requests.unshift({
				id: 'vr-' + Date.now(),
				type: type,
				client: client.name,
				rut: client.rut,
				place: client.place,
				date: '19/07/2026',
				status: 'Pendiente',
				detail:
					type === 'Baja'
						? byId('request-reason').value
						: type === 'Modificación'
							? 'Datos de cliente actualizados para revisión.'
							: 'Cliente nuevo para incorporar al cardex.',
			});
			close();
			requestPage = 1;
			render();
			byId('toast-region').innerHTML = "<div class='toast toast--success'>Solicitud enviada al supervisor.</div>";
		});
	});
})();
