(function () {
	'use strict';
	var clientId = new URLSearchParams(window.location.search).get('id') || 'cli-01';
	var supervisionId = new URLSearchParams(window.location.search).get('supervision') || (window.ReflexSession && window.ReflexSession.getSupervisionContext());
	var supervisionMode = Boolean(supervisionId);
	var activeTab = 'reminders';
	var reminderScope = 'pending';
	var reminderSearch = '';
	var editingNoteId = null;
	var editingReminderId = null;
	var editingVisitIndex = null;
	var editingAttentionSlotId = null;
	var editingAppointmentId = null;
	var cycleNames = ['C3 2025', 'C4 2025', 'C5 2025', 'C6 2025', 'C1 2026', 'C2 2026'];

	function byId(id) {
		return document.getElementById(id);
	}
	function escapeHtml(value) {
		return String(value || '').replace(/[&<>'"]/g, function (character) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character];
		});
	}
	function initials(name) {
		return name
			.split(' ')
			.map(function (word) {
				return word.charAt(0);
			})
			.join('')
			.slice(0, 2);
	}
	function toast(message) {
		var node = document.createElement('div');
		node.className = 'toast toast--success';
		node.textContent = message;
		byId('toast-region').appendChild(node);
		window.setTimeout(function () {
			node.remove();
		}, 3000);
	}
	function inputDate(value) {
		var parts = String(value || '').split('/');
		return parts.length === 3 ? parts[2] + '-' + parts[1] + '-' + parts[0] : value;
	}
	function displayDate(value) {
		var parts = String(value || '').split('-');
		return parts.length === 3 ? parts[2] + '/' + parts[1] + '/' + parts[0] : value;
	}
	function priorityClass(priority) {
		return priority === 'Urgente' ? 'badge--danger' : priority === 'Alta' ? 'badge--warning' : 'badge--neutral';
	}
	function closeModal(modal) {
		modal.hidden = true;
	}
	function openModal(id) {
		byId(id).hidden = false;
	}

	function renderInformation(client) {
		byId('client-information').innerHTML =
			"<div class='information-list information-list--complete'><div><span>Institución</span><strong>" +
			escapeHtml(client.institution) +
			'</strong></div><div><span>Especialidad</span><strong>' +
			escapeHtml(client.specialty) +
			'</strong></div><div><span>Especialidad target</span><strong>' +
			escapeHtml(client.targetSpecialty) +
			'</strong></div><div><span>Dirección de consulta</span><strong>' +
			escapeHtml(client.address) +
			'</strong></div><div><span>Ciudad</span><strong>' +
			escapeHtml(client.city) +
			"</strong></div><div><span>Correo profesional</span><a href='mailto:" +
			escapeHtml(client.email) +
			"'>" +
			escapeHtml(client.email) +
			"</a></div><div><span>Email profesional alternativo</span><a href='mailto:" +
			escapeHtml(client.additionalEmail) +
			"'>" +
			escapeHtml(client.additionalEmail) +
			'</a></div><div><span>Nombre secretaria</span><strong>' +
			escapeHtml(client.secretary) +
			'</strong></div><div><span>Teléfono secretaria</span><strong>' +
			escapeHtml(client.phone) +
			'</strong></div><div><span>Dirección alternativa</span><strong>' +
			escapeHtml(client.alternativeAddress) +
			'</strong></div></div>';
		var mapQuery = client.address + ', ' + client.city + ', Chile';
		byId('maps-frame').src = 'https://www.google.com/maps?q=' + encodeURIComponent(mapQuery) + '&output=embed';
		byId('maps-link').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapQuery);
		byId('visit-location').textContent = client.assignedLocation;
	}

	function renderCycleHeader(client, progress) {
		var values = client.history.concat([client.visits]);
		var frequencies = cycleNames
			.map(function (cycle, index) {
				var value = values[index] || 0;
				var fulfilled = value >= client.target;
				return (
					"<div class='client-frequency'><span>" +
					cycle +
					"</span><strong class='client-frequency__ticket " +
					(fulfilled ? 'is-met' : 'is-pending') +
					"'>" +
					value +
					'/' +
					client.target +
					'</strong></div>'
				);
			})
			.join('');
		byId('client-cycle-header').innerHTML =
			"<header class='client-cycle-info'><span class='fa fa-calendar-check-o'></span><div><h2>Información ciclo</h2><p>" +
			escapeHtml(window.ReflexMockData.currentCycle.name) +
			" · Finaliza el 30 de junio de 2026</p></div></header><div class='client-cycle-metrics'><div><span>Progreso del ciclo</span><strong>" +
			progress.completed +
			'/' +
			client.target +
			'</strong></div><div><span>Pendientes</span><strong>' +
			progress.pending +
			'</strong></div><div><span>Revisitas</span><strong>' +
			progress.revisits +
			"</strong></div></div><div class='client-frequency-header'><div><h2>Frecuencias por ciclo</h2><p>Seis ciclos anteriores:</p></div><div class='client-frequency-list'>" +
			frequencies +
			'</div></div>';
	}

	function renderSchedule(client) {
		var days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
		return (
			"<div class='workspace-header'><div><h2>Horario de atención</h2><p>Franjas de atención asignadas al profesional.</p></div><button class='button button--primary' type='button' data-action='new-attention'><span class='fa fa-plus'></span> Agregar horario</button></div><div class='attention-calendar'>" +
			days
				.map(function (day) {
					var slots = client.attentionSlots.filter(function (slot) {
						return slot.day === day;
					});
					return (
						"<article class='attention-day'><strong>" +
						day +
						"</strong><div class='attention-day__slots'>" +
						(slots.length
							? slots
									.map(function (slot) {
										return (
											"<div class='attention-slot'><span>" +
											slot.start +
											' - ' +
											slot.end +
											"</span><button class='icon-button' type='button' data-action='edit-attention' data-id='" +
											slot.id +
											"' aria-label='Editar horario de " +
											day +
											"'><span class='fa fa-pencil'></span></button></div>"
										);
									})
									.join('')
							: "<span class='is-unavailable'>Sin atención</span>") +
						'</div></article>'
					);
				})
				.join('') +
			'</div>'
		);
	}

	function renderNotes(client) {
		return (
			"<div class='workspace-header'><div><h2>Notas</h2><p>Notas específicas del profesional.</p></div><button class='button button--primary' type='button' data-action='new-note'><span class='fa fa-plus'></span> Nueva nota</button></div><div class='record-list'>" +
			client.notes
				.map(function (note) {
					return (
						"<article class='record-card'><div class='record-card__top'><span class='badge badge--info'>" +
						escapeHtml(note.cycle) +
						"</span><div class='record-card__actions'><button class='icon-button' type='button' data-action='edit-note' data-id='" +
						note.id +
						"' aria-label='Editar nota'><span class='fa fa-pencil'></span></button><button class='icon-button' type='button' data-action='delete-note' data-id='" +
						note.id +
						"' aria-label='Eliminar nota'><span class='fa fa-trash'></span></button></div></div><h3>" +
						escapeHtml(note.title) +
						"</h3><div class='record-card__dates'><span>Ingreso: " +
						escapeHtml(note.addedAt) +
						'</span></div><p>' +
						escapeHtml(note.text) +
						'</p></article>'
					);
				})
				.join('') +
			'</div>'
		);
	}

	function renderReminders(client) {
		var reminders = client.clientReminders.filter(function (reminder) {
			return (
				(reminderScope === 'history' ? reminder.done : !reminder.done) &&
				(reminder.title + ' ' + reminder.text).toLowerCase().indexOf(reminderSearch.toLowerCase()) > -1
			);
		});
		var rows = reminders
			.map(function (reminder) {
				return (
					"<article class='data-row data-row--reminder'><span class='badge badge--info'>" +
					reminder.cycle +
					"</span><span class='badge " +
					priorityClass(reminder.priority) +
					"'>" +
					reminder.priority +
					'</span><strong>' +
					escapeHtml(reminder.title) +
					'</strong><span>' +
					reminder.addedAt +
					'</span><span>' +
					reminder.dueAt +
					'</span><span>' +
					escapeHtml(reminder.text) +
					"</span><div class='data-row__actions'>" +
					(reminder.done
						? ''
						: "<button class='icon-button' type='button' data-action='toggle-reminder' data-id='" +
							reminder.id +
							"' aria-label='Marcar logrado'><span class='fa fa-check'></span></button>") +
					"<button class='icon-button' type='button' data-action='edit-reminder' data-id='" +
					reminder.id +
					"' aria-label='Editar recordatorio'><span class='fa fa-pencil'></span></button><button class='icon-button' type='button' data-action='delete-reminder' data-id='" +
					reminder.id +
					"' aria-label='Eliminar recordatorio'><span class='fa fa-trash'></span></button></div></article>"
				);
			})
			.join('');
		return (
			"<div class='workspace-header workspace-header--reminders'><div><h2>Recordatorios</h2><p>Historial de los últimos 12 ciclos.</p></div><div class='segmented-control'><button type='button' class='" +
			(reminderScope === 'pending' ? 'is-active' : '') +
			"' data-action='reminder-filter' data-scope='pending'>Pendientes</button><button type='button' class='" +
			(reminderScope === 'history' ? 'is-active' : '') +
			"' data-action='reminder-filter' data-scope='history'>Historial</button></div></div><div class='workspace-toolbar workspace-toolbar--reminders'><label class='search-field workspace-search'><span class='material-icon fa fa-search'></span><span class='sr-only'>Buscar recordatorios</span><input class='field-input' type='search' data-action='reminder-search' value='" +
			escapeHtml(reminderSearch) +
			"' placeholder='Buscar recordatorios'></label><div class='reminder-actions'><button class='button button--primary' type='button' data-action='new-reminder'><span class='fa fa-plus'></span> Nuevo recordatorio</button></div></div><div class='data-table'><div class='data-table__head data-row data-row--reminder'><span>Ciclo</span><span>Prioridad</span><span>Nombre</span><span>Ingreso</span><span>Término</span><span>Recordatorio</span><span>Acciones</span></div>" +
			(rows || "<div class='empty-state'>No hay recordatorios en esta vista.</div>") +
			'</div>'
		);
	}

	function renderProgramming(client) {
		var appointments = window.ReflexMockData.getAppointments().filter(function (appointment) {
			return appointment.clientId === client.id;
		});
		var rows = appointments
			.map(function (appointment) {
				return (
					"<article class='data-row data-row--programming'><span class='badge badge--info'>" +
					escapeHtml(appointment.cycle || 'C3 2026') +
					'</span><span>' +
					escapeHtml(appointment.date) +
					' · ' +
					escapeHtml(appointment.time) +
					'</span><strong>' +
					escapeHtml(appointment.type) +
					'<small>' +
					escapeHtml(appointment.note || 'Sin detalle adicional') +
					"</small></strong><div class='data-row__actions'>" +
					(appointment.cancelled
						? "<span class='badge badge--neutral'>Cancelada</span>"
						: "<button class='icon-button' type='button' data-action='edit-appointment' data-id='" +
							appointment.id +
							"' aria-label='Editar programación'><span class='fa fa-pencil'></span></button><button class='icon-button' type='button' data-action='reschedule-appointment' data-id='" +
							appointment.id +
							"' aria-label='Reprogramar'><span class='fa fa-calendar'></span></button><button class='icon-button' type='button' data-action='cancel-appointment' data-id='" +
							appointment.id +
							"' aria-label='Cancelar programación'><span class='fa fa-times'></span></button>") +
					'</div></article>'
				);
			})
			.join('');
		return (
			"<div class='workspace-header'><div><h2>Programación</h2><p>Compromisos asociados a este cliente.</p></div><button class='button button--primary' type='button' data-open-modal='schedule-modal'><span class='fa fa-plus'></span> Programar seguimiento</button></div><div class='data-table'><div class='data-table__head data-row data-row--programming'><span>Ciclo</span><span>Fecha</span><span>Motivo</span><span>Acciones</span></div>" +
			(rows || "<div class='empty-state'>No hay programaciones para este cliente.</div>") +
			'</div>'
		);
	}

	function renderHistory(client) {
		var rows = client.visitLog
			.map(function (visit, index) {
				return (
					"<article class='data-row data-row--visit'><span class='badge badge--info'>" +
					visit.cycle +
					'</span><span>' +
					visit.date +
					'</span><span>' +
					visit.time +
					"</span><span><span class='badge " +
					(visit.supervised ? 'badge--success' : 'badge--neutral') +
					"'>" +
					(visit.supervised ? 'Sí' : 'No') +
					'</span></span><strong>' +
					'Visita registrada' +
					'<small>' +
					escapeHtml(visit.comment || visit.result) +
					"</small></strong><button class='button button--secondary " + (supervisionMode ? 'supervisor-correction-button' : '') + "' type='button' data-action='edit-visit' data-index='" +
					index +
					"'>" + (supervisionMode ? 'Solicitar corrección' : 'Editar') + '</button></article>'
				);
			})
			.join('');
		return (
			"<div class='workspace-header'><div><h2>Historial de visitas</h2><p>Visitas registradas durante los últimos 12 ciclos.</p></div><button class='button button--primary' type='button' data-open-modal='visit-modal'><span class='fa fa-plus'></span> Registrar visita</button></div><div class='data-table'><div class='data-table__head data-row data-row--visit'><span>Ciclo</span><span>Fecha</span><span>Hora</span><span>Supervisada</span><span>Actividad</span><span>Acciones</span></div>" +
			rows +
			'</div>'
		);
	}

	function renderTab(client) {
		var content = byId('tab-content');
		content.innerHTML =
			activeTab === 'schedule'
				? renderSchedule(client)
				: activeTab === 'programming'
					? renderProgramming(client)
					: activeTab === 'notes'
						? renderNotes(client)
						: activeTab === 'reminders'
							? renderReminders(client)
							: renderHistory(client);
	}

	function render() {
		var client = window.ReflexMockData.getClient(clientId);
		if (!client) {
			window.location.href = 'clients.html';
			return;
		}
		var progress = window.ReflexMockData.getClientProgress(client);
		byId('breadcrumb-client').textContent = client.name;
		byId('client-initials').textContent = initials(client.name);
		byId('client-name').textContent = client.name;
		byId('client-subtitle').className = 'profile-identity__meta';
		byId('client-subtitle').innerHTML =
			'<span>RUT ' +
			escapeHtml(client.rut) +
			"</span><span>Categoría: <span class='badge " +
			(client.category === 'VIP' ? 'badge--danger' : 'badge--warning') +
			"'>" +
			escapeHtml(client.category) +
			'</span></span><span>Lugar de visita: ' +
			escapeHtml(client.place) +
			'</span>';
		renderInformation(client);
		renderCycleHeader(client, progress);
		renderTab(client);
	}

	function openNote(note) {
		editingNoteId = note ? note.id : null;
		byId('note-modal-title').textContent = note ? 'Editar nota' : 'Nueva nota';
		byId('note-title').value = note ? note.title : '';
		byId('note-added').value = note ? inputDate(note.addedAt) : '2026-06-16';
		byId('note-text').value = note ? note.text : '';
		openModal('note-modal');
	}
	function openReminder(reminder) {
		editingReminderId = reminder ? reminder.id : null;
		byId('reminder-modal-title').textContent = reminder ? 'Editar recordatorio' : 'Nuevo recordatorio';
		byId('reminder-title').value = reminder ? reminder.title : '';
		byId('reminder-priority').value = reminder ? reminder.priority : 'Normal';
		byId('reminder-added').value = reminder ? inputDate(reminder.addedAt) : '2026-06-16';
		byId('reminder-due').value = reminder ? inputDate(reminder.dueAt) : '2026-06-30';
		byId('reminder-text').value = reminder ? reminder.text : '';
		openModal('reminder-modal');
	}
	function openVisit(visit, index) {
		editingVisitIndex = typeof index === 'number' ? index : null;
		document.querySelector('#visit-modal h2').textContent = visit ? 'Editar visita' : 'Registrar visita';
		byId('visit-assigned-location').hidden = Boolean(visit);
		byId('visit-date').value = visit ? inputDate(visit.date) : '2026-06-16';
		byId('visit-time').value = visit ? visit.time : '10:30';
		byId('visit-type').value = visit ? visit.type : 'Visita médica';
		byId('visit-result').value = visit ? visit.result : 'Contacto realizado';
		byId('visit-supervised').checked = visit ? visit.supervised : false;
		byId('visit-note').value = visit ? visit.comment || '' : '';
		openModal('visit-modal');
	}
	function openAttention(slot) {
		editingAttentionSlotId = slot ? slot.id : null;
		byId('attention-modal-title').textContent = slot ? 'Editar horario' : 'Agregar horario';
		byId('delete-attention').hidden = !slot;
		byId('attention-day').value = slot ? slot.day : 'Lunes';
		byId('attention-start').value = slot ? slot.start : '09:00';
		byId('attention-end').value = slot ? slot.end : '13:00';
		openModal('attention-modal');
	}
	function openAppointment(appointment, mode) {
		editingAppointmentId = appointment ? appointment.id : null;
		document.querySelector('#schedule-modal h2').textContent = appointment
			? mode === 'reschedule'
				? 'Reprogramar seguimiento'
				: 'Editar programación'
			: 'Programar seguimiento';
		byId('schedule-date').value = appointment ? appointment.date : '2026-06-20';
		byId('schedule-time').value = appointment ? appointment.time : '10:00';
		byId('schedule-note').value = appointment ? appointment.note : '';
		openModal('schedule-modal');
	}

	document.addEventListener('DOMContentLoaded', function () {
		if (supervisionMode) {
			window.ReflexSession.setRole('supervisor');
			window.ReflexSession.setSupervisionContext(supervisionId);
			document.body.classList.add('is-supervision-mode');
			var team = window.ReflexMockData.getSupervisorDashboard().team;
			var observed = team.filter(function (member) { return member.id === supervisionId; })[0] || team[0];
			byId('sidebar-user-name').textContent = 'Martín Reyes'; byId('sidebar-user-role').textContent = 'Supervisor'; document.querySelector('.sidebar__profile .avatar').textContent = 'MR';
			var banner = byId('supervision-banner'); banner.hidden = false;
			banner.innerHTML = "<div class='supervision-banner__copy'><span class='fa fa-eye'></span><div><strong>Estás viendo la cartera de " + observed.name + " en modo supervisión.</strong><p>La información está disponible en solo lectura.</p></div></div><a class='button button--secondary' href='supervision.html'>Volver al equipo</a>";
			document.querySelector('.breadcrumbs a').href = 'clients.html?supervision=' + encodeURIComponent(supervisionId);
			document.querySelectorAll('.sidebar__nav a').forEach(function (link) { var label = link.querySelector('.nav-item__text').textContent; if (label === 'Resumen') { link.href = 'visitador.html?supervision=' + encodeURIComponent(supervisionId); } else if (label === 'Clientes') { link.href = 'clients.html?supervision=' + encodeURIComponent(supervisionId); } else if (label === 'Programación') { link.href = 'schedule.html?supervision=' + encodeURIComponent(supervisionId); } else if (label === 'Contactos realizados') { link.href = 'contacts.html?supervision=' + encodeURIComponent(supervisionId); } else if (label === 'Solicitudes') { link.href = 'visitador-requests.html?supervision=' + encodeURIComponent(supervisionId); } else if (label === 'Reportes') { link.href = 'reports.html?supervision=' + encodeURIComponent(supervisionId); } });
		} else { window.ReflexSession.setRole('visitador'); }
		render();
		document.querySelectorAll('[data-tab]').forEach(function (button) {
			button.addEventListener('click', function () {
				activeTab = button.getAttribute('data-tab');
				document.querySelectorAll('[data-tab]').forEach(function (item) {
					item.classList.toggle('is-active', item === button);
				});
				renderTab(window.ReflexMockData.getClient(clientId));
			});
		});
		document.querySelectorAll('[data-open-modal]').forEach(function (button) {
			button.addEventListener('click', function () {
				if (button.getAttribute('data-open-modal') === 'visit-modal') {
					openVisit();
				} else if (button.getAttribute('data-open-modal') === 'schedule-modal') {
					openAppointment();
				} else {
					openModal(button.getAttribute('data-open-modal'));
				}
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
		byId('tab-content').addEventListener('click', function (event) {
			var control = event.target.closest('[data-action], [data-open-modal]');
			if (!control) {
				return;
			}
			var client = window.ReflexMockData.getClient(clientId);
			var action = control.getAttribute('data-action');
			if (control.getAttribute('data-open-modal') === 'visit-modal') {
				openVisit();
				return;
			} else if (control.getAttribute('data-open-modal') === 'schedule-modal') {
				openAppointment();
				return;
			}
			if (action === 'new-note') {
				openNote();
			} else if (action === 'edit-note') {
				openNote(
					client.notes.filter(function (item) {
						return item.id === control.getAttribute('data-id');
					})[0],
				);
			} else if (action === 'delete-note' && window.confirm('¿Eliminar esta nota?')) {
				window.ReflexMockData.deleteClientNote(clientId, control.getAttribute('data-id'));
				renderTab(window.ReflexMockData.getClient(clientId));
			} else if (action === 'new-reminder') {
				openReminder();
			} else if (action === 'edit-reminder') {
				openReminder(
					client.clientReminders.filter(function (item) {
						return item.id === control.getAttribute('data-id');
					})[0],
				);
			} else if (action === 'delete-reminder' && window.confirm('¿Eliminar este recordatorio?')) {
				window.ReflexMockData.deleteClientReminder(clientId, control.getAttribute('data-id'));
				renderTab(window.ReflexMockData.getClient(clientId));
			} else if (action === 'toggle-reminder') {
				window.ReflexMockData.toggleClientReminder(clientId, control.getAttribute('data-id'));
				renderTab(window.ReflexMockData.getClient(clientId));
			} else if (action === 'reminder-filter') {
				reminderScope = control.getAttribute('data-scope');
				renderTab(client);
			} else if (action === 'new-attention') {
				openAttention();
			} else if (action === 'edit-attention') {
				openAttention(
					client.attentionSlots.filter(function (item) {
						return item.id === control.getAttribute('data-id');
					})[0],
				);
			} else if (action === 'edit-appointment' || action === 'reschedule-appointment') {
				openAppointment(
					window.ReflexMockData.getAppointments().filter(function (item) {
						return item.id === control.getAttribute('data-id');
					})[0],
					action === 'reschedule-appointment' ? 'reschedule' : 'edit',
				);
			} else if (action === 'cancel-appointment' && window.confirm('¿Cancelar esta programación?')) {
				window.ReflexMockData.cancelAppointment(control.getAttribute('data-id'));
				renderTab(window.ReflexMockData.getClient(clientId));
			} else if (action === 'edit-visit' && supervisionMode) {
				toast('Solicitud de corrección enviada al Administrador Reflex 360.');
			} else if (action === 'edit-visit') {
				openVisit(client.visitLog[Number(control.getAttribute('data-index'))], Number(control.getAttribute('data-index')));
			}
		});
		byId('tab-content').addEventListener('input', function (event) {
			if (event.target.getAttribute('data-action') === 'reminder-search') {
				reminderSearch = event.target.value;
				renderTab(window.ReflexMockData.getClient(clientId));
			}
		});
		byId('visit-form').addEventListener('submit', function (event) {
			event.preventDefault();
			var data = {
				site: window.ReflexMockData.getClient(clientId).assignedLocation,
				date: byId('visit-date').value,
				time: byId('visit-time').value,
				supervised: byId('visit-supervised').checked,
				type: byId('visit-type').value,
				result: byId('visit-result').value,
				comment: byId('visit-note').value,
			};
			if (editingVisitIndex === null) {
				window.ReflexMockData.createVisit(clientId, data);
			} else {
				window.ReflexMockData.updateVisit(clientId, editingVisitIndex, data);
			}
			closeModal(byId('visit-modal'));
			editingVisitIndex = null;
			render();
			toast('Visita guardada.');
		});
		byId('schedule-form').addEventListener('submit', function (event) {
			event.preventDefault();
			var appointmentData = {
				site: window.ReflexMockData.getClient(clientId).assignedLocation,
				date: byId('schedule-date').value,
				time: byId('schedule-time').value,
				type: 'Seguimiento',
				note: byId('schedule-note').value,
			};
			if (editingAppointmentId) {
				window.ReflexMockData.updateAppointment(editingAppointmentId, appointmentData);
			} else {
				window.ReflexMockData.createAppointment(clientId, appointmentData);
			}
			closeModal(byId('schedule-modal'));
			editingAppointmentId = null;
			render();
			toast('Seguimiento programado.');
		});
		byId('note-form').addEventListener('submit', function (event) {
			event.preventDefault();
			var data = {
				title: byId('note-title').value,
				addedAt: displayDate(byId('note-added').value),
				text: byId('note-text').value,
			};
			if (editingNoteId) {
				window.ReflexMockData.updateClientNote(clientId, editingNoteId, data);
			} else {
				window.ReflexMockData.createClientNote(clientId, data);
			}
			closeModal(byId('note-modal'));
			editingNoteId = null;
			renderTab(window.ReflexMockData.getClient(clientId));
			toast('Nota guardada.');
		});
		byId('reminder-form').addEventListener('submit', function (event) {
			event.preventDefault();
			var data = {
				title: byId('reminder-title').value,
				priority: byId('reminder-priority').value,
				addedAt: displayDate(byId('reminder-added').value),
				dueAt: displayDate(byId('reminder-due').value),
				text: byId('reminder-text').value,
			};
			if (editingReminderId) {
				window.ReflexMockData.updateClientReminder(clientId, editingReminderId, data);
			} else {
				window.ReflexMockData.createClientReminder(clientId, data);
			}
			closeModal(byId('reminder-modal'));
			editingReminderId = null;
			renderTab(window.ReflexMockData.getClient(clientId));
			toast('Recordatorio guardado.');
		});
		byId('attention-form').addEventListener('submit', function (event) {
			event.preventDefault();
			window.ReflexMockData.saveAttentionSlot(clientId, editingAttentionSlotId, {
				day: byId('attention-day').value,
				start: byId('attention-start').value,
				end: byId('attention-end').value,
			});
			closeModal(byId('attention-modal'));
			editingAttentionSlotId = null;
			renderTab(window.ReflexMockData.getClient(clientId));
			toast('Horario guardado.');
		});
		byId('delete-attention').addEventListener('click', function () {
			if (!editingAttentionSlotId || !window.confirm('¿Eliminar este horario?')) {
				return;
			}
			window.ReflexMockData.deleteAttentionSlot(clientId, editingAttentionSlotId);
			closeModal(byId('attention-modal'));
			editingAttentionSlotId = null;
			renderTab(window.ReflexMockData.getClient(clientId));
			toast('Horario eliminado.');
		});
		document.addEventListener('keydown', function (event) {
			if (event.key === 'Escape') {
				document.querySelectorAll('.modal-backdrop').forEach(function (modal) {
					modal.hidden = true;
				});
			}
		});
	});
})();
