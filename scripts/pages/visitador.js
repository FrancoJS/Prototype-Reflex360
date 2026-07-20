(function () {
	'use strict';
	var supervisionId =
		new URLSearchParams(window.location.search).get('supervision') ||
		window.ReflexSession.getSupervisionContext() ||
		'vm-01';
	var cycleCodes = ['C3 2025', 'C4 2025', 'C5 2025', 'C6 2025', 'C1 2026', 'C2 2026', 'C3 2026'];
	var cardexState = { search: '', category: 'Todas', page: 1 };
	var pageSize = 10;
	function byId(id) {
		return document.getElementById(id);
	}
	function escapeHtml(value) {
		return String(value).replace(/[&<>'"]/g, function (char) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[char];
		});
	}
	function ticket(value, target, code) {
		var completed = Math.min(value, target);
		var met = value >= target;
		var label =
			code + ': ' + completed + ' de ' + target + ' visitas' + (met ? ', frecuencia cumplida' : ', frecuencia pendiente');
		return (
			"<span class='visit-ticket " +
			(met ? 'is-met' : 'is-pending') +
			"' aria-label='" +
			escapeHtml(label) +
			"' title='" +
			escapeHtml(label) +
			"'>" +
			completed +
			'/' +
			target +
			'</span>'
		);
	}
	function metricCards(member) {
		var primary = [
			{
				label: 'Cobertura',
				value: member.coverage + '%',
				detail: member.completed + ' de ' + member.target + ' contactos objetivo',
				icon: 'fa-bar-chart',
				modifier: 'is-coverage',
			},
			{ label: 'Contactos realizados', value: member.completed, icon: 'fa-check-circle-o' },
			{ label: 'Contactos objetivo', value: member.target, icon: 'fa-bullseye' },
			{ label: 'Contactos pendientes', value: member.pending, icon: 'fa-calendar-times-o', modifier: 'is-pending' },
		];
		var secondary = [
			{ label: 'Clientes asignados', value: member.clients, icon: 'fa-users' },
			{ label: 'Revisitas', value: member.revisits, icon: 'fa-refresh' },
			{ label: 'Visitas supervisadas', value: member.supervised, icon: 'fa-eye' },
			{ label: 'Contactos registrados', value: member.registered, icon: 'fa-phone' },
		];
		byId('observed-primary-metrics').innerHTML = primary
			.map(function (item) {
				return (
					"<article class='cycle-kpi " +
					(item.modifier || '') +
					"'><span class='cycle-kpi__label'>" +
					item.label +
					"</span><div class='cycle-kpi__value'><strong>" +
					item.value +
					'</strong>' +
					(item.detail ? "<small class='cycle-kpi__detail'>" + item.detail + '</small>' : '') +
					"</div><span class='cycle-kpi__icon fa " +
					item.icon +
					"'></span></article>"
				);
			})
			.join('');
		byId('observed-secondary-metrics').innerHTML = secondary
			.map(function (item) {
				return (
					"<article class='cycle-kpi cycle-kpi--secondary'><span class='cycle-kpi__label'>" +
					item.label +
					'</span><strong>' +
					item.value +
					"</strong><span class='cycle-kpi__icon fa " +
					item.icon +
					"'></span></article>"
				);
			})
			.join('');
	}
	function filteredClients() {
		return window.ReflexMockData.getClients()
			.filter(function (client) {
				return (
					(cardexState.category === 'Todas' || client.category === cardexState.category) &&
					client.name.toLowerCase().indexOf(cardexState.search.toLowerCase()) > -1
				);
			})
			.sort(function (first, second) {
				return first.name.localeCompare(second.name);
			});
	}
	function renderCardex() {
		var clients = filteredClients();
		var pages = Math.max(1, Math.ceil(clients.length / pageSize));
		cardexState.page = Math.min(cardexState.page, pages);
		var visible = clients.slice((cardexState.page - 1) * pageSize, cardexState.page * pageSize);
		byId('observed-cardex-list').innerHTML = visible.length
			? visible
					.map(function (client) {
						var values = client.history.concat([client.visits]);
						var total = values.reduce(function (sum, value) {
							return sum + value;
						}, 0);
						return (
							"<article class='cardex-row'><div class='cardex-client'><a href='client-detail.html?id=" +
							client.id +
							'&supervision=' +
							encodeURIComponent(supervisionId) +
							"'><strong>" +
							escapeHtml(client.name) +
							'</strong></a><span>' +
							escapeHtml(client.specialty) +
							' · ' +
							escapeHtml(client.place) +
							"</span></div><span class='badge " +
							(client.category === 'VIP' ? 'badge--danger' : 'badge--warning') +
							"'>" +
							client.category +
							'</span>' +
							values
								.map(function (value, index) {
									return (
										"<span class='cardex-cycle " +
										(index === 6 ? 'is-current' : '') +
										"'>" +
										ticket(value, client.target, cycleCodes[index]) +
										'</span>'
									);
								})
								.join('') +
							"<strong class='cardex-total'>" +
							total +
							'</strong></article>'
						);
					})
					.join('')
			: "<div class='empty-state'>No hay Clientes que coincidan con los filtros.</div>";
		byId('observed-cardex-pagination').innerHTML = clients.length
			? '<span>Mostrando ' +
				((cardexState.page - 1) * pageSize + 1) +
				'-' +
				Math.min(cardexState.page * pageSize, clients.length) +
				' de ' +
				clients.length +
				" Clientes</span><div class='pagination-controls'><button class='pagination-button' type='button' data-page='" +
				(cardexState.page - 1) +
				"' aria-label='Página anterior'" +
				(cardexState.page === 1 ? ' disabled' : '') +
				"><span class='fa fa-chevron-left'></span></button>" +
				Array.apply(null, Array(pages))
					.map(function (_, index) {
						var page = index + 1;
						return (
							"<button class='pagination-button " +
							(page === cardexState.page ? 'is-active' : '') +
							"' type='button' data-page='" +
							page +
							"'>" +
							page +
							'</button>'
						);
					})
					.join('') +
				"<button class='pagination-button' type='button' data-page='" +
				(cardexState.page + 1) +
				"' aria-label='Página siguiente'" +
				(cardexState.page === pages ? ' disabled' : '') +
				"><span class='fa fa-chevron-right'></span></button></div>"
			: '';
		byId('observed-cardex-pagination')
			.querySelectorAll('[data-page]')
			.forEach(function (button) {
				button.addEventListener('click', function () {
					cardexState.page = Number(button.getAttribute('data-page'));
					renderCardex();
				});
			});
	}
	document.addEventListener('DOMContentLoaded', function () {
		window.ReflexSession.setRole('supervisor');
		window.ReflexSession.setSupervisionContext(supervisionId);
		var member =
			window.ReflexMockData.getSupervisorDashboard().team.filter(function (item) {
				return item.id === supervisionId;
			})[0] || window.ReflexMockData.getSupervisorDashboard().team[0];
		var currentHref = 'visitador.html?supervision=' + encodeURIComponent(supervisionId);
		var clientsHref = 'clients.html?supervision=' + encodeURIComponent(supervisionId);
		var scheduleHref = 'schedule.html?supervision=' + encodeURIComponent(supervisionId);
		var contactsHref = 'contacts.html?supervision=' + encodeURIComponent(supervisionId);
		var requestsHref = 'visitador-requests.html?supervision=' + encodeURIComponent(supervisionId);
		var reportsHref = 'reports.html?supervision=' + encodeURIComponent(supervisionId);
		byId('observed-title').textContent = member.name;
		byId('observed-rut').textContent = 'RUT ' + member.rut;
		byId('observed-initials').textContent = member.initials;
		byId('supervision-banner').innerHTML =
			"<div class='supervision-banner__copy'><span class='fa fa-eye'></span><div><strong>Estás viendo la cartera de " +
			member.name +
			" en modo supervisión.</strong><p>La información está disponible en solo lectura.</p></div></div><a class='button button--secondary' href='supervision.html'>Volver al equipo</a>";
		byId('supervised-summary-link').href = currentHref;
		byId('supervised-clients-link').href = clientsHref;
		byId('supervised-schedule-link').href = scheduleHref;
		byId('supervised-contacts-link').href = contactsHref;
		byId('supervised-requests-link').href = requestsHref;
		byId('supervised-reports-link').href = reportsHref;
		metricCards(member);
		renderCardex();
		byId('observed-cardex-search').addEventListener('input', function (event) {
			cardexState.search = event.target.value;
			cardexState.page = 1;
			renderCardex();
		});
		byId('observed-cardex-category').addEventListener('change', function (event) {
			cardexState.category = event.target.value;
			cardexState.page = 1;
			renderCardex();
		});
	});
})();
