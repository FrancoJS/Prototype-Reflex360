(function () {
	'use strict';
	var activePlace = 'Todos';
	var teamState = { search: '', sortDirection: null, page: 1 };
	var teamPageSize = 6;
	function byId(id) {
		return document.getElementById(id);
	}
	function enterPortfolio(id) {
		try {
			window.sessionStorage.setItem(
				'reflex360-supervision-return',
				JSON.stringify({ scrollY: window.scrollY, activePlace: activePlace, teamState: teamState }),
			);
		} catch (error) {
			/* El retorno continúa sin persistencia. */
		}
		window.ReflexSession.setSupervisionContext(id);
		window.location.href = 'visitador.html?supervision=' + encodeURIComponent(id) + '&return=supervision.html';
	}
	function renderMetrics(data) {
		var metrics = data.metrics;
		var primary = [
			{
				label: 'Cobertura',
				value: metrics.coverage + '%',
				detail: metrics.completed + ' de ' + metrics.target + ' contactos objetivo',
				icon: 'fa-bar-chart',
				modifier: 'is-coverage',
			},
			{ label: 'Contactos realizados', value: metrics.completed, icon: 'fa-check-circle-o' },
			{ label: 'Contactos objetivo', value: metrics.target, icon: 'fa-bullseye' },
			{ label: 'Contactos pendientes', value: metrics.pending, icon: 'fa-calendar-times-o', modifier: 'is-pending' },
		];
		var secondary = [
			{ label: 'Clientes asignados', value: metrics.clients, icon: 'fa-users' },
			{ label: 'Revisitas', value: metrics.revisits, icon: 'fa-refresh' },
			{ label: 'Visitas supervisadas', value: metrics.supervised, icon: 'fa-eye' },
			{ label: 'Contactos registrados', value: metrics.registered, icon: 'fa-phone' },
		];
		byId('team-primary-metrics').innerHTML = primary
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
		byId('team-secondary-metrics').innerHTML = secondary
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
	function renderTeam(data) {
		var matching = data.team.filter(function (member) {
			return (member.name + ' ' + member.rut + ' ' + member.zone).toLowerCase().indexOf(teamState.search.toLowerCase()) > -1;
		});
		if (teamState.sortDirection) {
			matching.sort(function (first, second) {
				return teamState.sortDirection === 'desc' ? second.coverage - first.coverage : first.coverage - second.coverage;
			});
		}
		var pages = Math.max(1, Math.ceil(matching.length / teamPageSize));
		teamState.page = Math.min(teamState.page, pages);
		var visible = matching.slice((teamState.page - 1) * teamPageSize, teamState.page * teamPageSize);
		byId('team-list').innerHTML = visible.length
			? visible
					.map(function (member) {
						var identity = member.hasProfile
							? "<button class='team-member__open' type='button' data-portfolio='" +
								member.id +
								"'><strong>" +
								member.name +
								'</strong></button>'
							: '<strong>' + member.name + '</strong>';
						return (
							"<article class='team-row'><div class='team-member'><span class='avatar'>" +
							member.initials +
							'</span><div>' +
							identity +
							'<span>RUT ' +
							member.rut +
							' · ' +
							member.zone +
							' · ' +
							member.clients +
							" clientes</span></div></div><div class='team-coverage'><strong>" +
							member.coverage +
							"%</strong><span class='team-coverage__track'><i style='width:" +
							member.coverage +
							"%'></i></span></div><span>" +
							member.completed +
							' / ' +
							member.target +
							"</span><span class='team-danger'>" +
							member.pending +
							'</span><span>' +
							member.revisits +
							'</span><span>' +
							member.supervised +
							'</span>' +
							(member.hasProfile
								? "<button class='button button--secondary team-action' type='button' data-portfolio='" +
									member.id +
									"'>Ver visitador <span class='fa fa-arrow-right'></span></button>"
								: "<span class='team-action team-action--empty'>Sin perfil demo</span>") +
							'</article>'
						);
					})
					.join('')
			: "<div class='empty-state'>No hay visitadores que coincidan con la búsqueda.</div>";
		byId('team-list')
			.querySelectorAll('[data-portfolio]')
			.forEach(function (button) {
				button.addEventListener('click', function () {
					enterPortfolio(button.getAttribute('data-portfolio'));
				});
			});
		byId('team-pagination').innerHTML = matching.length
			? '<span>Mostrando ' +
				((teamState.page - 1) * teamPageSize + 1) +
				'-' +
				Math.min(teamState.page * teamPageSize, matching.length) +
				' de ' +
				matching.length +
				" visitadores</span><div class='pagination-controls'><button class='pagination-button' type='button' data-team-page='" +
				(teamState.page - 1) +
				"' aria-label='Página anterior'" +
				(teamState.page === 1 ? ' disabled' : '') +
				"><span class='fa fa-chevron-left'></span></button>" +
				Array.apply(null, Array(pages))
					.map(function (_, index) {
						var page = index + 1;
						return (
							"<button class='pagination-button " +
							(page === teamState.page ? 'is-active' : '') +
							"' type='button' data-team-page='" +
							page +
							"'>" +
							page +
							'</button>'
						);
					})
					.join('') +
				"<button class='pagination-button' type='button' data-team-page='" +
				(teamState.page + 1) +
				"' aria-label='Página siguiente'" +
				(teamState.page === pages ? ' disabled' : '') +
				"><span class='fa fa-chevron-right'></span></button></div>"
			: '';
		byId('team-pagination')
			.querySelectorAll('[data-team-page]')
			.forEach(function (button) {
				button.addEventListener('click', function () {
					teamState.page = Number(button.getAttribute('data-team-page'));
					renderTeam(data);
				});
			});
	}
	function render() {
		var data = window.ReflexMockData.getSupervisorDashboard(activePlace);
		renderMetrics(data);
		renderTeam(data);
	}
	document.addEventListener('DOMContentLoaded', function () {
		window.ReflexSession.setRole('supervisor');
		window.ReflexSession.clearSupervisionContext();
		var savedReturn = null;
		try {
			savedReturn = JSON.parse(window.sessionStorage.getItem('reflex360-supervision-return') || 'null');
			if (savedReturn) {
				activePlace = savedReturn.activePlace || activePlace;
				teamState = Object.assign(teamState, savedReturn.teamState || {});
				window.sessionStorage.removeItem('reflex360-supervision-return');
			}
		} catch (error) {
			/* El resumen conserva su estado inicial. */
		}
		document.querySelectorAll('[data-place-filter]').forEach(function (button) {
			var selected = button.getAttribute('data-place-filter') === activePlace;
			button.classList.toggle('is-active', selected);
			button.setAttribute('aria-pressed', String(selected));
		});
		byId('team-search').value = teamState.search;
		if (teamState.sortDirection) {
			byId('team-coverage-sort').setAttribute('aria-pressed', 'true');
			byId('team-coverage-sort').classList.add('is-active');
			byId('team-coverage-sort').querySelector('.fa').className =
				'fa ' + (teamState.sortDirection === 'desc' ? 'fa-sort-desc' : 'fa-sort-asc');
		}
		byId('team-search').addEventListener('input', function (event) {
			teamState.search = event.target.value;
			teamState.page = 1;
			renderTeam(window.ReflexMockData.getSupervisorDashboard(activePlace));
		});
		byId('team-coverage-sort').addEventListener('click', function () {
			teamState.sortDirection = teamState.sortDirection === 'desc' ? 'asc' : 'desc';
			teamState.page = 1;
			byId('team-coverage-sort').setAttribute('aria-pressed', 'true');
			byId('team-coverage-sort').classList.add('is-active');
			byId('team-coverage-sort').querySelector('.fa').className =
				'fa ' + (teamState.sortDirection === 'desc' ? 'fa-sort-desc' : 'fa-sort-asc');
			renderTeam(window.ReflexMockData.getSupervisorDashboard(activePlace));
		});
		document.querySelectorAll('[data-place-filter]').forEach(function (button) {
			button.addEventListener('click', function () {
				activePlace = button.getAttribute('data-place-filter');
				document.querySelectorAll('[data-place-filter]').forEach(function (item) {
					var selected = item === button;
					item.classList.toggle('is-active', selected);
					item.setAttribute('aria-pressed', String(selected));
				});
				render();
			});
		});
		render();
		if (savedReturn && typeof savedReturn.scrollY === 'number') {
			window.setTimeout(function () {
				window.scrollTo(0, savedReturn.scrollY);
			}, 0);
		}
	});
})();
