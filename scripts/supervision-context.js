(function () {
    'use strict';

    function getId() {
        var queryId = new URLSearchParams(window.location.search).get('supervision');
        return queryId || (window.ReflexSession && window.ReflexSession.getSupervisionContext()) || null;
    }

    function getMember(id) {
        var dashboard = window.ReflexMockData && window.ReflexMockData.getSupervisorDashboard();
        return dashboard && dashboard.team ? dashboard.team.filter(function (member) { return member.id === id; })[0] : null;
    }

    function linkFor(label, id) {
        var pages = {
            'Resumen': 'visitador.html',
            'Clientes': 'clients.html',
            'Programación': 'schedule.html',
            'Contactos realizados': 'contacts.html',
            'Solicitudes': 'visitador-requests.html',
            'Reportes': 'reports.html'
        };
        return pages[label] ? pages[label] + '?supervision=' + encodeURIComponent(id) : null;
    }

    function applyNavigation(id) {
        document.querySelectorAll('.sidebar__nav .nav-item').forEach(function (item) {
            var text = item.querySelector('.nav-item__text');
            var href = text && linkFor(text.textContent.trim(), id);
            if (href) { item.href = href; }
        });
        var nav = document.querySelector('.sidebar__nav');
        if (nav && !document.getElementById('back-to-team-link')) {
            var back = document.createElement('a');
            back.className = 'nav-item';
            back.id = 'back-to-team-link';
            back.href = 'supervision.html';
            back.innerHTML = "<span class='nav-item__icon fa fa-arrow-left'></span><span class='nav-item__text'>Volver al equipo</span>";
            nav.appendChild(back);
        }
    }

    function start() {
        var id = getId();
        if (!id) { return null; }
        var member = getMember(id);
        window.ReflexSession.setRole('supervisor');
        window.ReflexSession.setSupervisionContext(id);
        document.body.classList.add('is-supervision-mode');
        var copy = document.querySelector('.sidebar__profile-copy');
        var avatar = document.querySelector('.sidebar__profile .avatar');
        if (copy) { copy.innerHTML = '<strong>Martín Reyes</strong><span>Supervisor</span>'; }
        if (avatar) { avatar.textContent = 'MR'; }
        applyNavigation(id);
        var main = document.querySelector('.main-content');
        if (main) {
            var banner = document.getElementById('supervision-banner') || document.createElement('section');
            banner.className = 'supervision-banner';
            banner.id = 'supervision-banner';
            banner.hidden = false;
            banner.innerHTML = "<div class='supervision-banner__copy'><span class='fa fa-eye'></span><div><strong>Estás viendo la cartera de " + (member ? member.name : 'este visitador') + " en modo supervisión.</strong><p>La información está disponible en solo lectura.</p></div></div><a class='button button--secondary button--compact' href='supervision.html'>Volver al equipo</a>";
            if (!banner.parentNode) { main.insertBefore(banner, main.firstChild); }
        }
        return { id: id, member: member };
    }

    window.ReflexSupervision = { start: start, getId: getId, linkFor: linkFor };
}());
