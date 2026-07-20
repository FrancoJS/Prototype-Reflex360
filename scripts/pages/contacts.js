(function () {
	'use strict';
	var state = { search: '', page: 1 };
	var pageSize = 8;
	function byId(id) { return document.getElementById(id); }
	function escapeHtml(value) { return String(value || '').replace(/[&<>'"]/g, function (char) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[char]; }); }
	function contacts() { return window.ReflexMockData.getClients().reduce(function (all, client) { return all.concat((client.visitLog || []).filter(function (visit) { return visit.cycle === 'C3 2026' && visit.result === 'Contacto realizado'; }).map(function (visit) { return { client: client.name, rut: client.rut, place: client.place, date: visit.date, time: visit.time, supervised: visit.supervised }; })); }, []).sort(function (a, b) { return (b.date + b.time).localeCompare(a.date + a.time); }); }
	function render() {
		var matches = contacts().filter(function (item) { return (item.client + item.rut).toLowerCase().indexOf(state.search.toLowerCase()) > -1; });
		var pages = Math.max(1, Math.ceil(matches.length / pageSize)); state.page = Math.min(state.page, pages);
		var visible = matches.slice((state.page - 1) * pageSize, state.page * pageSize);
		byId('contacts-list').innerHTML = visible.length ? visible.map(function (item) { return "<article class='data-row contacts-row'><span>" + escapeHtml(item.date) + "</span><span>" + escapeHtml(item.time) + "</span><strong>" + escapeHtml(item.client) + "</strong><span>" + escapeHtml(item.rut) + "</span><span class='badge badge--neutral'>" + item.place + "</span><span class='badge " + (item.supervised ? 'badge--info' : 'badge--neutral') + "'>" + (item.supervised ? 'Sí' : 'No') + "</span></article>"; }).join('') : "<div class='empty-state'>No hay contactos que coincidan con la búsqueda.</div>";
		byId('contacts-pagination').innerHTML = matches.length ? "<span>Mostrando " + ((state.page - 1) * pageSize + 1) + '-' + Math.min(state.page * pageSize, matches.length) + ' de ' + matches.length + " contactos</span><div class='pagination-controls'>" + Array.apply(null, Array(pages)).map(function (_, index) { var page = index + 1; return "<button class='pagination-button " + (page === state.page ? 'is-active' : '') + "' type='button' data-contact-page='" + page + "'>" + page + '</button>'; }).join('') + '</div>' : '';
		byId('contacts-pagination').querySelectorAll('[data-contact-page]').forEach(function (button) { button.addEventListener('click', function () { state.page = Number(button.getAttribute('data-contact-page')); render(); }); });
	}
	document.addEventListener('DOMContentLoaded', function () { var supervision = window.ReflexSupervision && window.ReflexSupervision.start(); if (!supervision) { window.ReflexSession.setRole('visitador'); } render(); byId('contact-search').addEventListener('input', function (event) { state.search = event.target.value; state.page = 1; render(); }); });
})();
