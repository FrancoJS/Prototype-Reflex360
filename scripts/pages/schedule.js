(function () {
	'use strict';
	var view = 'week';
	var supervisionId =
		new URLSearchParams(window.location.search).get('supervision') ||
		(window.ReflexSession && window.ReflexSession.getSupervisionContext());
	var supervisionMode = Boolean(supervisionId);
	var selectedAppointmentId = null;
	var monthNames = [
		'enero',
		'febrero',
		'marzo',
		'abril',
		'mayo',
		'junio',
		'julio',
		'agosto',
		'septiembre',
		'octubre',
		'noviembre',
		'diciembre',
	];
	function byId(id) {
		return document.getElementById(id);
	}
	function escapeHtml(value) {
		return String(value || '').replace(/[&<>'"]/g, function (character) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character];
		});
	}
	function client(id) {
		return window.ReflexMockData.getClient(id);
	}
	function formatDate(date) {
		var value = new Date(date + 'T12:00:00');
		return value.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' });
	}
	function activeAppointments() {
		return window.ReflexMockData.getAppointments().filter(function (appointment) {
			return !appointment.cancelled;
		});
	}
	function appointmentCard(appointment) {
		var profile = client(appointment.clientId);
		return (
			"<article class='appointment-card'><time>" +
			escapeHtml(appointment.time) +
			"</time><div><a class='appointment-client-link' href='client-detail.html?id=" +
			appointment.clientId +
			(supervisionMode ? '&supervision=' + encodeURIComponent(supervisionId) : '') +
			"'>" +
			escapeHtml(profile ? profile.name : 'Cliente') +
			'</a><small>' +
			escapeHtml(appointment.note || 'Sin nota de programación') +
			"</small></div><button class='button button--secondary' type='button' data-appointment-info='" +
			appointment.id +
			"'>Abrir</button></article>"
		);
	}
	function renderWeek(appointments) {
		var groups = {};
		appointments.forEach(function (appointment) {
			groups[appointment.date] = groups[appointment.date] || [];
			groups[appointment.date].push(appointment);
		});
		return (
			Object.keys(groups)
				.sort()
				.map(function (date) {
					return (
						"<section class='schedule-day panel'><h2>" +
						formatDate(date) +
						'</h2>' +
						groups[date].map(appointmentCard).join('') +
						'</section>'
					);
				})
				.join('') || "<div class='empty-state'>No hay compromisos programados para esta semana.</div>"
		);
	}
	function renderMonth(appointments) {
		var year = 2026;
		var month = 5;
		var totalDays = 30;
		var firstDay = new Date(year, month, 1).getDay();
		var mondayOffset = (firstDay + 6) % 7;
		var byDay = {};
		appointments.forEach(function (appointment) {
			var day = Number(appointment.date.slice(-2));
			byDay[day] = byDay[day] || [];
			byDay[day].push(appointment);
		});
		var blanks = Array.apply(null, Array(mondayOffset))
			.map(function () {
				return "<div class='month-day is-empty'></div>";
			})
			.join('');
		var days = Array.apply(null, Array(totalDays))
			.map(function (_, index) {
				var day = index + 1;
				return (
					"<article class='month-day'><strong>" +
					day +
					"</strong><div class='month-day__appointments'>" +
					(byDay[day] || [])
						.map(function (appointment) {
							var profile = client(appointment.clientId);
							return (
								"<button type='button' data-appointment-info='" +
								appointment.id +
								"'><span>" +
								escapeHtml(appointment.time) +
								'</span> ' +
								escapeHtml(profile ? profile.name : 'Cliente') +
								'</button>'
							);
						})
						.join('') +
					'</div></article>'
				);
			})
			.join('');
		return (
			"<section class='month-calendar panel'><header class='month-calendar__header'><h2>Junio 2026</h2></header><div class='month-calendar__weekdays'><span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span></div><div class='month-calendar__grid'>" +
			blanks +
			days +
			'</div></section>'
		);
	}
	function render() {
		var appointments = activeAppointments();
		byId('schedule-view-label').textContent = view === 'week' ? 'Semana del 16 al 20 de junio' : 'Junio de 2026';
		byId('schedule-list').innerHTML = view === 'week' ? renderWeek(appointments) : renderMonth(appointments);
	}
	function closeModal() {
		byId('appointment-info-modal').hidden = true;
		selectedAppointmentId = null;
	}
	function openAppointment(appointmentId) {
		var appointment = window.ReflexMockData.getAppointments().filter(function (item) {
			return item.id === appointmentId;
		})[0];
		var profile = appointment && client(appointment.clientId);
		if (!appointment || !profile) {
			return;
		}
		selectedAppointmentId = appointment.id;
		byId('appointment-information').innerHTML =
			"<div class='appointment-information__grid'><div><span>Nombre cliente</span><strong>" +
			escapeHtml(profile.name) +
			'</strong></div><div><span>RUT</span><strong>' +
			escapeHtml(profile.rut) +
			"</strong></div><div class='is-wide'><span>Dirección</span><strong>" +
			escapeHtml(profile.address + ', ' + profile.city) +
			'</strong></div><div><span>Fecha</span><strong>' +
			escapeHtml(formatDate(appointment.date) + ' · ' + appointment.time) +
			"</strong></div><div class='is-wide'><span>Nota</span><strong>" +
			escapeHtml(appointment.note || 'Sin nota de programación') +
			'</strong></div></div>';
		byId('appointment-profile').href =
			'client-detail.html?id=' +
			appointment.clientId +
			(supervisionMode ? '&supervision=' + encodeURIComponent(supervisionId) : '');
		byId('appointment-info-modal').hidden = false;
	}
	document.addEventListener('DOMContentLoaded', function () {
		if (supervisionMode) {
			window.ReflexSession.setRole('supervisor');
			window.ReflexSession.setSupervisionContext(supervisionId);
			document.body.classList.add('is-supervision-mode');
			var team = window.ReflexMockData.getSupervisorDashboard().team;
			var observed =
				team.filter(function (member) {
					return member.id === supervisionId;
				})[0] || team[0];
			byId('sidebar-user-name').textContent = 'Martín Reyes';
			byId('sidebar-user-role').textContent = 'Supervisor';
			document.querySelector('.sidebar__profile .avatar').textContent = 'MR';
			var banner = byId('supervision-banner');
			banner.hidden = false;
			banner.innerHTML =
				"<div class='supervision-banner__copy'><span class='fa fa-eye'></span><div><strong>Estás viendo la cartera de " +
				observed.name +
				" en modo supervisión.</strong><p>La información está disponible en solo lectura.</p></div></div><a class='button button--secondary' href='supervision.html'>Volver al equipo</a>";
			document.querySelectorAll('.sidebar__nav a').forEach(function (link) {
				var label = link.querySelector('.nav-item__text').textContent;
				if (label === 'Resumen') {
					link.href = 'visitador.html?supervision=' + encodeURIComponent(supervisionId);
				} else if (label === 'Clientes') {
					link.href = 'clients.html?supervision=' + encodeURIComponent(supervisionId);
				} else if (label === 'Contactos realizados') {
					link.href = 'contacts.html?supervision=' + encodeURIComponent(supervisionId);
				} else if (label === 'Solicitudes') {
					link.href = 'visitador-requests.html?supervision=' + encodeURIComponent(supervisionId);
				} else if (label === 'Reportes') {
					link.href = 'reports.html?supervision=' + encodeURIComponent(supervisionId);
				}
			});
			byId('delete-appointment').hidden = true;
		} else {
			window.ReflexSession.setRole('visitador');
		}
		render();
		document.querySelectorAll('[data-schedule-view]').forEach(function (button) {
			button.addEventListener('click', function () {
				view = button.getAttribute('data-schedule-view');
				document.querySelectorAll('[data-schedule-view]').forEach(function (item) {
					item.classList.toggle('is-active', item === button);
				});
				render();
			});
		});
		byId('schedule-list').addEventListener('click', function (event) {
			var button = event.target.closest('[data-appointment-info]');
			if (button) {
				openAppointment(button.getAttribute('data-appointment-info'));
			}
		});
		document.querySelectorAll('[data-close-appointment-modal]').forEach(function (button) {
			button.addEventListener('click', closeModal);
		});
		byId('appointment-info-modal').addEventListener('click', function (event) {
			if (event.target === byId('appointment-info-modal')) {
				closeModal();
			}
		});
		byId('delete-appointment').addEventListener('click', function () {
			if (supervisionMode || !selectedAppointmentId || !window.confirm('¿Borrar esta programación?')) {
				return;
			}
			window.ReflexMockData.cancelAppointment(selectedAppointmentId);
			closeModal();
			render();
		});
	});
})();
