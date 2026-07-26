(function () {
	'use strict';

	var activePlace = 'Todos';
	var cardexState = { search: '', category: 'Todas', page: 1 };
	var modalReminderState = { search: '', priority: 'Todas' };
	var pageSize = 10;
	var cycleCodes = ['C3 2025', 'C4 2025', 'C5 2025', 'C6 2025', 'C1 2026', 'C2 2026', 'C3 2026'];

	function byId(id) {
		return document.getElementById(id);
	}
	function escapeHtml(value) {
		return String(value).replace(/[&<>'"]/g, function (char) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[char];
		});
	}
	function badgeClass(category) {
		return category === 'VIP' ? 'badge--danger' : 'badge--warning';
	}
	function initials(name) {
		return name
			.split(' ')
			.filter(Boolean)
			.slice(-2)
			.map(function (word) {
				return word.charAt(0);
			})
			.join('');
	}
	function reminderPriorityClass(priority) {
		return priority === 'Urgente' ? 'is-urgent' : priority === 'Alta' ? 'is-high' : 'is-normal';
	}
	function birthdayStatusClass(days) {
		return days <= 2 ? 'is-soon' : days <= 5 ? 'is-near' : 'is-later';
	}

	function renderUser() {
		var user = window.ReflexMockData.users.visitador;
		byId('sidebar-user-name').textContent = user.name;
		byId('sidebar-user-role').textContent = user.role;
	}

	function renderCycleSummary(data) {
		var metrics = data.metrics;
		var primaryCards = [
			{ label: 'Cobertura', value: metrics.coverage + '%', detail: metrics.completed + ' de ' + metrics.target + ' contactos objetivo', progress: metrics.coverage, icon: 'fa-bar-chart', modifier: 'is-coverage' },
			{ label: 'Contactos realizados', value: metrics.completed, icon: 'fa-check-circle-o', modifier: '' },
			{ label: 'Contactos objetivo', value: metrics.target, icon: 'fa-bullseye', modifier: '' },
			{ label: 'Contactos pendientes', value: metrics.pending, icon: 'fa-calendar-times-o', modifier: 'is-pending' },
		];
		var secondaryCards = [
			{ label: 'Clientes asignados', value: metrics.totalClients, icon: 'fa-users' },
			{ label: 'Revisitas', value: metrics.revisits, icon: 'fa-refresh' },
			{ label: 'Visitas supervisadas', value: metrics.supervisedVisits, icon: 'fa-eye' },
			{ label: 'Contactos registrados', value: metrics.completed + metrics.revisits, icon: 'fa-phone' },
		];
		byId('cycle-primary-metrics').setAttribute('aria-busy', 'false');
		byId('cycle-primary-metrics').innerHTML = primaryCards
			.map(function (item) {
				return "<article class='cycle-kpi " + item.modifier + "'><span class='cycle-kpi__label'>" + item.label + "</span><div class='cycle-kpi__value'><strong>" + item.value + "</strong>" + (item.detail ? "<small class='cycle-kpi__detail'>" + item.detail + "</small>" : '') + "</div>" + (typeof item.progress === 'number' ? "<div class='cycle-kpi__progress' role='progressbar' aria-label='Cobertura del ciclo' aria-valuemin='0' aria-valuemax='100' aria-valuenow='" + item.progress + "'><span style='width: " + item.progress + "%'></span></div>" : '') + "<span class='cycle-kpi__icon fa " + item.icon + "' aria-hidden='true'></span></article>";
			})
			.join('');
		byId('cycle-secondary-metrics').setAttribute('aria-busy', 'false');
		byId('cycle-secondary-metrics').innerHTML = secondaryCards
			.map(function (item) {
				return "<article class='cycle-kpi cycle-kpi--secondary'><span class='cycle-kpi__label'>" + item.label + "</span><strong>" + item.value + "</strong><span class='cycle-kpi__icon fa " + item.icon + "' aria-hidden='true'></span></article>";
			})
			.join('');
	}

	function filterCardex(clients) {
		var search = cardexState.search.toLocaleLowerCase();
		return clients
			.filter(function (client) {
				return (
					(cardexState.category === 'Todas' || client.category === cardexState.category) &&
					client.name.toLocaleLowerCase().indexOf(search) > -1
				);
			})
			.sort(function (a, b) {
				return a.name.localeCompare(b.name);
			});
	}

	function renderTicket(visits, target, code) {
		var met = visits >= target;
		var completed = Math.min(visits, target);
		var progress = completed + '/' + target;
		var label = code + ': ' + progress + ' visitas completadas' + (met ? ', frecuencia cumplida' : ', frecuencia pendiente');
		return (
			"<span class='visit-ticket " +
			(met ? 'is-met' : 'is-pending') +
			"' aria-label='" +
			escapeHtml(label) +
			"' title='" +
			escapeHtml(label) +
			"'>" +
			progress +
			'</span>'
		);
	}

	function renderCardex(data) {
		var clients = filterCardex(data.clients);
		var pages = Math.max(1, Math.ceil(clients.length / pageSize));
		if (cardexState.page > pages) {
			cardexState.page = pages;
		}
		var start = (cardexState.page - 1) * pageSize;
		var visibleClients = clients.slice(start, start + pageSize);
		byId('cardex-list').innerHTML = visibleClients.length
			? visibleClients
					.map(function (client) {
						var visitsByCycle = client.history.concat([client.visits]);
						var tickets = visitsByCycle
							.map(function (visits, index) {
								return (
									"<span class='cardex-cycle " +
									(index === 6 ? 'is-current' : '') +
									"' data-cycle='" +
									cycleCodes[index] +
									"'>" +
									renderTicket(visits, client.target, cycleCodes[index]) +
									'</span>'
								);
							})
							.join('');
						var totalVisits = visitsByCycle.reduce(function (total, visits) {
							return total + visits;
						}, 0);
						return (
							"<article class='cardex-row' role='row'><div class='cardex-client' role='cell'><a href='client-detail.html?id=" +
							escapeHtml(client.id) +
							"'><strong>" +
							escapeHtml(client.name) +
							'</strong></a><span>' +
							escapeHtml(client.specialty) +
							' · ' +
							escapeHtml(client.place) +
							"</span></div><span class='badge " +
							badgeClass(client.category) +
							"' role='cell'>" +
							escapeHtml(client.category) +
							'</span>' +
							tickets +
							"<span class='cardex-total' role='cell'><strong>" +
							totalVisits +
							'</strong><small>visitas</small></span></article>'
						);
					})
					.join('')
			: "<div class='empty-state'>No hay Clientes que coincidan con los filtros.</div>";
		renderPagination(clients.length, pages);
	}

	function renderPagination(total, pages) {
		var pagination = byId('cardex-pagination');
		var buttons = [];
		for (var page = 1; page <= pages; page += 1) {
			buttons.push(
				"<button type='button' class='pagination-button " +
					(page === cardexState.page ? 'is-active' : '') +
					"' data-cardex-page='" +
					page +
					"' aria-label='Ir a página " +
					page +
					"' aria-current='" +
					(page === cardexState.page ? 'page' : 'false') +
					"'>" +
					page +
					'</button>',
			);
		}
		pagination.innerHTML =
			'<span>Mostrando ' +
			((cardexState.page - 1) * pageSize + 1) +
			'-' +
			Math.min(cardexState.page * pageSize, total) +
			' de ' +
			total +
			" Clientes</span><div class='pagination-controls'>" +
			buttons.join('') +
			'</div>';
		pagination.querySelectorAll('[data-cardex-page]').forEach(function (button) {
			button.addEventListener('click', function () {
				cardexState.page = Number(button.getAttribute('data-cardex-page'));
				renderCardex(window.ReflexMockData.getDashboard('Todos'));
			});
		});
	}

	function renderBirthdays(data) {
		byId('birthday-list').innerHTML = data.birthdays
			.map(function (birthday) {
				return (
					"<a class='birthday-item' href='coming-soon.html?module=Perfil%20de%20Cliente'><span class='avatar' aria-hidden='true'>" +
					escapeHtml(initials(birthday.name)) +
					'</span><span><strong>' +
					escapeHtml(birthday.name) +
					'</strong><small>' +
					escapeHtml(birthday.specialty) +
					' · ' +
					escapeHtml(birthday.date) +
					'</small></span><em>' +
					escapeHtml(birthday.remaining) +
					'</em></a>'
				);
			})
			.join('');
	}

	function renderBirthdayModal(data) {
		byId('birthday-modal-list').innerHTML = data.birthdayDetails
			.map(function (birthday) {
				return (
					"<tr><td><span class='modal-person'><span class='avatar' aria-hidden='true'>" +
					escapeHtml(initials(birthday.name)) +
					'</span>' +
					escapeHtml(birthday.name) +
					'</span></td><td>' +
					escapeHtml(birthday.date) +
					"</td><td><span class='modal-status " +
					birthdayStatusClass(birthday.days) +
					"'>" +
					escapeHtml(birthday.remaining) +
					'</span></td></tr>'
				);
			})
			.join('');
	}

	function renderRemindersModal(data) {
		var search = modalReminderState.search.toLocaleLowerCase();
		var reminders = data.reminderDetails.filter(function (reminder) {
			return (
				(modalReminderState.priority === 'Todas' || reminder.priority === modalReminderState.priority) &&
				(reminder.title + ' ' + reminder.client + ' ' + reminder.note).toLocaleLowerCase().indexOf(search) > -1
			);
		});
		byId('reminders-modal-list').innerHTML = reminders.length
			? reminders
					.map(function (reminder) {
						return (
							"<tr><td><span class='modal-priority " +
							reminderPriorityClass(reminder.priority) +
							"'>" +
							escapeHtml(reminder.priority) +
							'</span></td><td><strong>' +
							escapeHtml(reminder.title) +
							'</strong></td><td>' +
							escapeHtml(reminder.client) +
							'</td><td>' +
							escapeHtml(reminder.added) +
							'</td><td>' +
							escapeHtml(reminder.term) +
							'</td><td>' +
							escapeHtml(reminder.note) +
							"</td><td><div class='modal-table__actions'><button class='modal-action' type='button' data-modal-reminder-action='complete' data-modal-reminder-id='" +
							reminder.id +
							"' aria-label='Marcar recordatorio como realizado' title='Marcar realizado'><span class='fa fa-check-circle-o' aria-hidden='true'></span></button><button class='modal-action' type='button' data-modal-reminder-action='edit' aria-label='Editar recordatorio' title='Editar'><span class='fa fa-pencil' aria-hidden='true'></span></button><button class='modal-action' type='button' data-modal-reminder-action='delete' aria-label='Eliminar recordatorio' title='Eliminar'><span class='fa fa-trash-o' aria-hidden='true'></span></button></div></td></tr>"
						);
					})
					.join('')
			: "<tr><td colspan='7'>No hay recordatorios que coincidan con los filtros.</td></tr>";
		byId('reminders-modal-list')
			.querySelectorAll('[data-modal-reminder-action]')
			.forEach(function (button) {
				button.addEventListener('click', function () {
					var action = button.getAttribute('data-modal-reminder-action');
					if (action === 'complete') {
						window.ReflexMockData.completeReminder(button.getAttribute('data-modal-reminder-id'));
						render();
						renderRemindersModal(window.ReflexMockData.getDashboard(activePlace));
						showToast('Recordatorio marcado como realizado.');
						return;
					}
					showToast(
						action === 'edit'
							? 'Edición de recordatorio disponible en la siguiente fase.'
							: 'Eliminación de recordatorio disponible en la siguiente fase.',
					);
				});
			});
	}

	function renderReminders(data) {
		var container = byId('reminder-list');
		container.innerHTML = data.reminders.length
			? data.reminders
					.map(function (reminder) {
						var overdue = reminder.status === 'Vencido';
						return (
							"<article class='compact-reminder " +
							(overdue ? 'is-overdue' : '') +
							"'><span class='compact-reminder__indicator' aria-hidden='true'></span><div><strong>" +
							escapeHtml(reminder.title) +
							'</strong><span>' +
							escapeHtml(reminder.client) +
							' · ' +
							escapeHtml(reminder.due) +
							"</span><span class='compact-reminder__meta'><span class='badge " +
							(overdue ? 'badge--danger' : reminder.priority === 'Alta' ? 'badge--warning' : 'badge--neutral') +
							"'>" +
							escapeHtml(reminder.priority) +
							'</span> ' +
							escapeHtml(reminder.status) +
							"</span></div><button class='reminder-action' type='button' data-reminder-id='" +
							reminder.id +
							"'>Marcar realizado</button></article>"
						);
					})
					.join('')
			: "<div class='empty-state'>No hay recordatorios pendientes.</div>";
		container.querySelectorAll('[data-reminder-id]').forEach(function (button) {
			button.addEventListener('click', function () {
				if (!window.confirm('¿Marcar este recordatorio como realizado?')) {
					return;
				}
				window.ReflexMockData.completeReminder(button.getAttribute('data-reminder-id'));
				render();
				showToast('Recordatorio marcado como realizado.');
			});
		});
	}

	function renderBirthdayAlerts(data) {
		var alerts = data.birthdayAlerts;
		byId('alerts-popover-content').innerHTML = alerts.length
			? alerts
					.map(function (birthday) {
						return (
							"<div class='popover-alert'><span class='fa fa-birthday-cake' aria-hidden='true'></span><span><strong>Cumpleaños próximo</strong><br>" +
							escapeHtml(birthday.name) +
							' · ' +
							escapeHtml(birthday.remaining) +
							'</span></div>'
						);
					})
					.join('')
			: "<p class='popover-alert'>No hay cumpleaños próximos.</p>";
		byId('notification-dot').hidden = !alerts.length;
	}

	function renderCycleState() {
		byId('cycle-pill').textContent = window.ReflexMockData.currentCycle.active
			? window.ReflexMockData.currentCycle.name
			: 'Histórico';
	}

	function openModal(id) {
		var modal = byId(id);
		if (!modal) {
			return;
		}
		var data = window.ReflexMockData.getDashboard(activePlace);
		if (id === 'birthday-modal') {
			renderBirthdayModal(data);
		}
		if (id === 'reminders-modal') {
			renderRemindersModal(data);
		}
		modal.hidden = false;
		document.body.classList.add('has-modal');
		modal.querySelector('.modal-close').focus();
	}

	function closeModal(modal) {
		modal.hidden = true;
		document.body.classList.remove('has-modal');
	}

	function initModals() {
		document.querySelectorAll('[data-open-modal]').forEach(function (button) {
			button.addEventListener('click', function () {
				openModal(button.getAttribute('data-open-modal'));
			});
		});
		document.querySelectorAll('[data-close-modal]').forEach(function (button) {
			button.addEventListener('click', function () {
				closeModal(button.closest('.modal-backdrop'));
			});
		});
		document.querySelectorAll('.modal-backdrop').forEach(function (modal) {
			modal.addEventListener('click', function (event) {
				if (event.target === modal) {
					closeModal(modal);
				}
			});
		});
		byId('reminder-modal-search').addEventListener('input', function (event) {
			modalReminderState.search = event.target.value;
			renderRemindersModal(window.ReflexMockData.getDashboard(activePlace));
		});
		byId('reminder-modal-priority').addEventListener('change', function (event) {
			modalReminderState.priority = event.target.value;
			renderRemindersModal(window.ReflexMockData.getDashboard(activePlace));
		});
		document.addEventListener('keydown', function (event) {
			if (event.key !== 'Escape') {
				return;
			}
			document.querySelectorAll('.modal-backdrop').forEach(function (modal) {
				if (!modal.hidden) {
					closeModal(modal);
				}
			});
		});
	}

	function showToast(message) {
		var toast = document.createElement('div');
		toast.className = 'toast toast--success';
		toast.innerHTML = "<span class='fa fa-check-circle' aria-hidden='true'></span><span>" + escapeHtml(message) + '</span>';
		byId('toast-region').appendChild(toast);
		window.setTimeout(function () {
			toast.remove();
		}, 3200);
	}

	function render() {
		var summaryData = window.ReflexMockData.getDashboard(activePlace);
		renderCycleSummary(summaryData);
		renderCardex(window.ReflexMockData.getDashboard('Todos'));
		renderBirthdays(summaryData);
		renderReminders(summaryData);
		renderBirthdayAlerts(summaryData);
		renderCycleState();
	}

	function initFilters() {
		byId('cardex-search').addEventListener('input', function (event) {
			cardexState.search = event.target.value;
			cardexState.page = 1;
			renderCardex(window.ReflexMockData.getDashboard('Todos'));
		});
		byId('cardex-category').addEventListener('change', function (event) {
			cardexState.category = event.target.value;
			cardexState.page = 1;
			renderCardex(window.ReflexMockData.getDashboard('Todos'));
		});
		document.querySelectorAll('[data-place-filter]').forEach(function (button) {
			button.addEventListener('click', function () {
				activePlace = button.getAttribute('data-place-filter');
				document.querySelectorAll('[data-place-filter]').forEach(function (item) {
					var isActive = item === button;
					item.classList.toggle('is-active', isActive);
					item.setAttribute('aria-pressed', isActive ? 'true' : 'false');
				});
				render();
			});
		});
	}

	document.addEventListener('DOMContentLoaded', function () {
		if (!window.ReflexSession) {
			return;
		}
		window.ReflexSession.setRole('visitador');
		renderUser();
		initFilters();
		initModals();
		render();
	});
})();
