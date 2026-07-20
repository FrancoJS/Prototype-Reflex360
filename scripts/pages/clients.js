(function () {
	'use strict';
	var state = { search: '', category: 'Todas', place: 'Todos', page: 1 };
	var pageSize = 8;
	var supervisionId = new URLSearchParams(window.location.search).get('supervision') || (window.ReflexSession && window.ReflexSession.getSupervisionContext());
	function byId(id) {
		return document.getElementById(id);
	}
	function badge(category) {
		return category === 'VIP' ? 'badge--danger' : 'badge--warning';
	}
	function render() {
		var clients = window.ReflexMockData.getClients().filter(function (client) {
			return (
				(state.category === 'Todas' || client.category === state.category) &&
				(state.place === 'Todos' || client.place === state.place) &&
				(client.name + ' ' + client.specialty + ' ' + client.rut + ' ' + client.institution)
					.toLowerCase()
					.indexOf(state.search.toLowerCase()) > -1
			);
		});
		var totalPages = Math.max(1, Math.ceil(clients.length / pageSize));
		state.page = Math.min(state.page, totalPages);
		var pageClients = clients.slice((state.page - 1) * pageSize, state.page * pageSize);
		byId('client-list').innerHTML = clients.length
			? pageClients
					.map(function (client) {
						var progress = window.ReflexMockData.getClientProgress(client);
						return (
							"<article class='client-row'><a class='client-row__name' href='client-detail.html?id=" +
							client.id +
							(supervisionId ? '&supervision=' + encodeURIComponent(supervisionId) : '') +
							"'><span>" +
							client.name +
							"</span></a><span class='client-row__meta'>" +
							client.rut +
							"</span><span class='client-row__meta'>" +
							client.institution +
							"</span><span class='client-row__meta'>" +
							client.address +
							"</span><span class='client-row__meta'>" +
							client.city +
							"</span><span class='client-row__meta'>" +
							client.place +
							"</span><span class='badge " +
							badge(client.category) +
							"'>" +
							client.category +
							"</span><span class='progress-inline'><strong>" +
							progress.completed +
							'/' +
							client.target +
							"</strong><span class='progress-inline__track'><span style='width:" +
							progress.coverage +
							"%'></span></span></span><a class='icon-button client-row__open' href='client-detail.html?id=" +
							client.id +
							(supervisionId ? '&supervision=' + encodeURIComponent(supervisionId) : '') +
							"' aria-label='Abrir perfil de " +
							client.name +
							"'><span class='fa fa-chevron-right'></span></a></article>"
						);
					})
					.join('')
			: "<div class='empty-state'>No hay Clientes que coincidan con los filtros.</div>";
		byId('client-pagination').innerHTML = clients.length
			? '<span>Mostrando ' +
				((state.page - 1) * pageSize + 1) +
				'-' +
				Math.min(state.page * pageSize, clients.length) +
				' de ' +
				clients.length +
				" Clientes</span><div class='pagination-controls'><button class='pagination-button' type='button' data-client-page='" +
				(state.page - 1) +
				"' aria-label='Página anterior'" +
				(state.page === 1 ? ' disabled' : '') +
				"><span class='fa fa-chevron-left'></span></button>" +
				Array.apply(null, Array(totalPages))
					.map(function (_, index) {
						var page = index + 1;
						return (
							"<button class='pagination-button " +
							(page === state.page ? 'is-active' : '') +
							"' type='button' data-client-page='" +
							page +
							"' aria-label='Página " +
							page +
							"'>" +
							page +
							'</button>'
						);
					})
					.join('') +
				"<button class='pagination-button' type='button' data-client-page='" +
				(state.page + 1) +
				"' aria-label='Página siguiente'" +
				(state.page === totalPages ? ' disabled' : '') +
				"><span class='fa fa-chevron-right'></span></button></div>"
			: '';
		byId('client-pagination')
			.querySelectorAll('[data-client-page]')
			.forEach(function (button) {
				button.addEventListener('click', function () {
					state.page = Number(button.getAttribute('data-client-page'));
					render();
				});
			});
	}
	document.addEventListener('DOMContentLoaded', function () {
		if (supervisionId) {
			window.ReflexSession.setRole('supervisor');
			window.ReflexSession.setSupervisionContext(supervisionId);
			var supervisorData = window.ReflexMockData.getSupervisorDashboard();
			var observed = supervisorData.team.filter(function (member) { return member.id === supervisionId; })[0] || supervisorData.team[0];
			document.body.classList.add('is-supervision-mode');
			byId('sidebar-user-name').textContent = 'Martín Reyes'; byId('sidebar-user-role').textContent = 'Supervisor';
			document.querySelector('.sidebar__profile .avatar').textContent = 'MR';
			var banner = byId('supervision-banner');
			banner.hidden = false;
			banner.innerHTML = "<div class='supervision-banner__copy'><span class='fa fa-eye'></span><div><strong>Estás viendo la cartera de " + observed.name + " en modo supervisión.</strong><p>La información está disponible en solo lectura.</p></div></div><a class='button button--secondary' href='supervision.html'>Volver al equipo</a>";
			document.querySelectorAll('.sidebar__nav a').forEach(function (link) { var label = link.querySelector('.nav-item__text').textContent; if (label === 'Resumen') { link.href = 'visitador.html?supervision=' + encodeURIComponent(supervisionId); } else if (label === 'Programación') { link.href = 'schedule.html?supervision=' + encodeURIComponent(supervisionId); } else if (label === 'Contactos realizados') { link.href = 'contacts.html?supervision=' + encodeURIComponent(supervisionId); } else if (label === 'Solicitudes') { link.href = 'visitador-requests.html?supervision=' + encodeURIComponent(supervisionId); } else if (label === 'Reportes') { link.href = 'reports.html?supervision=' + encodeURIComponent(supervisionId); } });
		} else { window.ReflexSession.setRole('visitador'); }
		byId('client-search').addEventListener('input', function (event) {
			state.search = event.target.value;
			state.page = 1;
			render();
		});
		byId('client-category').addEventListener('change', function (event) {
			state.category = event.target.value;
			state.page = 1;
			render();
		});
		byId('client-place').addEventListener('change', function (event) {
			state.place = event.target.value;
			state.page = 1;
			render();
		});
		byId('clear-client-filters').addEventListener('click', function () {
			state = { search: '', category: 'Todas', place: 'Todos', page: 1 };
			byId('client-search').value = '';
			byId('client-category').value = 'Todas';
			byId('client-place').value = 'Todos';
			render();
		});
		render();
	});
})();
