(function () {
	'use strict';

	function byId(id) {
		return document.getElementById(id);
	}

	function updateRoleOptions(role) {
		document.querySelectorAll('.role-option').forEach(function (option) {
			option.classList.toggle('is-selected', option.querySelector('input').value === role);
		});
		var user = window.ReflexMockData.users[role];
		if (user) {
			var contextName = byId('context-name');
			var contextDetails = byId('context-details');
			if (contextName) { contextName.textContent = user.name; }
			if (contextDetails) { contextDetails.textContent = user.company + ' · ' + user.zone; }
		}
	}

	function initAccess() {
		var form = byId('role-selector');
		if (!form || !window.ReflexSession) {
			return;
		}
		var currentRole = window.ReflexSession.getRole();
		var input = form.querySelector("input[value='" + currentRole + "']") || form.querySelector("input[value='visitador']");
		input.checked = true;
		updateRoleOptions(input.value);
		form.addEventListener('change', function (event) {
			updateRoleOptions(event.target.value);
		});
		form.addEventListener('submit', function (event) {
			event.preventDefault();
			var role = form.querySelector("input[name='role']:checked").value;
			window.ReflexSession.clearSupervisionContext();
			window.ReflexSession.setRole(role);
			window.location.href = role === 'supervisor' ? 'pages/supervision.html' : 'pages/dashboard.html';
		});
	}

	function closePopovers() {
		[byId('alerts-popover'), byId('user-popover')].forEach(function (popover) {
			if (popover) {
				popover.hidden = true;
			}
		});
		[byId('alerts-toggle'), byId('user-menu-toggle')].forEach(function (toggle) {
			if (toggle) {
				toggle.setAttribute('aria-expanded', 'false');
			}
		});
	}

	function initTheme() {
		var theme = 'light';
		try { theme = window.sessionStorage.getItem('reflex360-theme') || theme; } catch (error) { /* Se usa el tema claro. */ }
		document.documentElement.setAttribute('data-theme', theme);
		var topbar = document.querySelector('.topbar');
		if (!topbar) { return; }
		var actions = topbar.querySelector('.topbar__actions');
		if (!actions) { actions = document.createElement('div'); actions.className = 'topbar__actions'; topbar.appendChild(actions); }
		var button = document.createElement('button');
		button.className = 'icon-button'; button.type = 'button'; button.setAttribute('aria-label', 'Cambiar modo de color');
		function renderThemeButton() { var dark = document.documentElement.getAttribute('data-theme') === 'dark'; button.innerHTML = "<span class='fa " + (dark ? 'fa-sun-o' : 'fa-moon-o') + "' aria-hidden='true'></span>"; button.setAttribute('title', dark ? 'Usar modo claro' : 'Usar modo oscuro'); }
		button.addEventListener('click', function () { var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', next); try { window.sessionStorage.setItem('reflex360-theme', next); } catch (error) { /* El tema solo dura esta vista. */ } renderThemeButton(); });
		renderThemeButton(); actions.prepend(button);
	}

	function initAssistant() {
		if (!document.querySelector('.app-page')) { return; }
		var widget = document.createElement('aside'); widget.className = 'assistant-widget'; widget.setAttribute('aria-label', 'Asistente Reflex');
		widget.innerHTML = "<section class='assistant-panel' hidden><header class='assistant-panel__header'><div><strong>Asistente Reflex</strong><span>Demo MVP</span></div><button class='icon-button' type='button' data-assistant-close aria-label='Cerrar asistente'><span class='fa fa-times'></span></button></header><p class='assistant-message'>Puedo ayudarte a revisar el avance del ciclo y encontrar información de tu cartera.</p><div class='assistant-actions'><button type='button' data-assistant-message='Tu cobertura se actualiza desde los contactos registrados del ciclo vigente.'>Ver cobertura</button><button type='button' data-assistant-message='Puedes revisar pendientes desde el Resumen y el cardex asignado.'>Ver pendientes</button></div></section><button class='assistant-toggle' type='button' aria-label='Abrir asistente' aria-expanded='false'><span class='fa fa-commenting-o' aria-hidden='true'></span></button>";
		document.body.appendChild(widget);
		var panel = widget.querySelector('.assistant-panel'); var toggle = widget.querySelector('.assistant-toggle');
		toggle.addEventListener('click', function () { var open = panel.hidden; panel.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); });
		widget.querySelector('[data-assistant-close]').addEventListener('click', function () { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); });
		widget.querySelectorAll('[data-assistant-message]').forEach(function (button) { button.addEventListener('click', function () { widget.querySelector('.assistant-message').textContent = button.getAttribute('data-assistant-message'); }); });
	}

	function initShell() {
		var shell = byId('app-shell');
		if (!shell) {
			return;
		}
		var toggle = byId('sidebar-toggle');
		var sidebar = byId('sidebar');
		var mobileClose = document.querySelector('[data-close-sidebar]');
		var alertsToggle = byId('alerts-toggle');
		var userToggle = byId('user-menu-toggle');
		var alertsPopover = byId('alerts-popover');
		var userPopover = byId('user-popover');
		var resetButton = byId('reset-demo');
		var footer = sidebar && sidebar.querySelector('.sidebar__footer');
		var exitButton = byId('exit-demo');
		if (footer && !exitButton) {
			exitButton = document.createElement('button');
			exitButton.className = 'nav-item nav-item--button';
			exitButton.id = 'exit-demo';
			exitButton.type = 'button';
			exitButton.innerHTML = "<span class='nav-item__icon fa fa-sign-out'></span><span class='nav-item__text'>Salir de la demo</span>";
			footer.appendChild(exitButton);
		}

		function isMobile() {
			return window.matchMedia('(max-width: 1199px)').matches;
		}
		toggle.setAttribute('aria-expanded', String(!isMobile()));
		function toggleSidebar() {
			if (isMobile()) {
				shell.classList.toggle('is-mobile-sidebar-open');
				toggle.setAttribute('aria-expanded', String(shell.classList.contains('is-mobile-sidebar-open')));
			} else {
				shell.classList.toggle('is-sidebar-collapsed');
				var collapsed = shell.classList.contains('is-sidebar-collapsed');
				sidebar.classList.toggle('is-collapsed', collapsed);
				toggle.setAttribute('aria-expanded', String(!collapsed));
				toggle.setAttribute('aria-label', collapsed ? 'Expandir navegación' : 'Contraer navegación');
				toggle.setAttribute('data-tooltip', collapsed ? 'Expandir navegación' : 'Contraer navegación');
			}
		}
		toggle.addEventListener('click', toggleSidebar);
		if (mobileClose) {
			mobileClose.addEventListener('click', function () {
				shell.classList.remove('is-mobile-sidebar-open');
			});
		}
		if (alertsToggle && alertsPopover) {
			alertsToggle.addEventListener('click', function (event) {
				event.stopPropagation();
				var show = alertsPopover.hidden;
				closePopovers();
				alertsPopover.hidden = !show;
				alertsToggle.setAttribute('aria-expanded', String(show));
			});
		}
		if (userToggle && userPopover) {
			userToggle.addEventListener('click', function (event) {
				event.stopPropagation();
				var show = userPopover.hidden;
				closePopovers();
				userPopover.hidden = !show;
				userToggle.setAttribute('aria-expanded', String(show));
			});
		}
		document.addEventListener('click', closePopovers);
		document.addEventListener('keydown', function (event) {
			if (event.key === 'Escape') {
				shell.classList.remove('is-mobile-sidebar-open');
				closePopovers();
				toggle.focus();
			}
		});
		window.addEventListener('resize', function () {
			if (!isMobile()) {
				shell.classList.remove('is-mobile-sidebar-open');
			}
		});
		if (resetButton) {
			resetButton.addEventListener('click', function () {
				window.ReflexSession.reset();
				window.ReflexSession.setRole('visitador');
				window.location.href = 'dashboard.html';
			});
		}
		if (exitButton) {
			exitButton.addEventListener('click', function () {
				window.ReflexSession.exitDemo();
				window.location.href = '../index.html';
			});
		}
	}

	function initComingSoon() {
		var copy = byId('coming-soon-copy');
		if (!copy) {
			return;
		}
		var module = new URLSearchParams(window.location.search).get('module') || 'Este módulo';
		copy.textContent =
			module +
			' se incorporará en una siguiente fase de la demo. Mientras tanto, puedes volver al Resumen del Visitador médico.';
	}

	document.addEventListener('DOMContentLoaded', function () {
		initTheme();
		initAccess();
		initShell();
		initComingSoon();
		initAssistant();
	});
})();
