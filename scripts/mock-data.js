(function () {
	'use strict';

	var clients = [
		{
			id: 'cli-01',
			name: 'Camila Fernanda Rojas Muñoz',
			rut: '16.849.325-7',
			institution: 'Clínica Indisa',
			city: 'Santiago',
			address: 'Av. Santa María 1810, piso 5, Providencia',
			specialty: 'Cardiología',
			category: 'VIP',
			place: 'Consulta',
			target: 3,
			visits: 2,
			history: [3, 3, 2, 3, 1, 3],
		},
		{
			id: 'cli-02',
			name: 'Mateo Andrés Silva Contreras',
			rut: '12.345.678-9',
			institution: 'RedSalud',
			city: 'Santiago',
			address: 'Av. Apoquindo 3990, piso 7, Las Condes',
			specialty: 'Medicina interna',
			category: 'A',
			place: 'Consulta',
			target: 3,
			visits: 3,
			history: [3, 3, 3, 3, 3, 3],
		},
		{
			id: 'cli-03',
			name: 'Farmacia Central',
			rut: '76.183.094-2',
			institution: 'Farmacia Central',
			city: 'Santiago',
			address: 'Alameda 4845, local 12, Estación Central',
			specialty: 'Farmacia',
			category: 'VIP',
			place: 'Farmacia',
			target: 2,
			visits: 3,
			history: [2, 1, 2, 2, 3, 2],
		},
		{
			id: 'cli-04',
			name: 'Paula Alejandra Mena Vidal',
			rut: '14.701.490-2',
			institution: 'Policenter Providencia',
			city: 'Santiago',
			address: 'Av. Providencia 2040, consulta 508, Providencia',
			specialty: 'Neurología',
			category: 'A',
			place: 'Consulta',
			target: 2,
			visits: 0,
			history: [1, 2, 2, 1, 2, 2],
		},
		{
			id: 'cli-05',
			name: 'Andrés Ignacio Castro Vergara',
			rut: '15.432.891-4',
			institution: 'Clínica Alemana',
			city: 'Santiago',
			address: 'Vitacura 5951, consulta 412, Vitacura',
			specialty: 'Pediatría',
			category: 'A',
			place: 'Consulta',
			target: 1,
			visits: 1,
			history: [1, 1, 1, 1, 0, 1],
		},
		{
			id: 'cli-06',
			name: 'Farmacia Los Robles',
			rut: '77.203.651-9',
			institution: 'Farmacia Los Robles',
			city: 'Santiago',
			address: 'Av. Ossa 241, local 4, La Reina',
			specialty: 'Farmacia',
			category: 'A',
			place: 'Farmacia',
			target: 2,
			visits: 1,
			history: [2, 1, 2, 2, 1, 2],
		},
		{
			id: 'cli-07',
			name: 'Valentina Isabel Soto Ramírez',
			rut: '18.224.567-3',
			institution: 'Clínica Santa María',
			city: 'Santiago',
			address: 'Av. Santa María 0500, consulta 702, Recoleta',
			specialty: 'Dermatología',
			category: 'A',
			place: 'Consulta',
			target: 2,
			visits: 2,
			history: [2, 2, 2, 2, 2, 2],
		},
		{
			id: 'cli-08',
			name: 'Lucas Sebastián Herrera Paredes',
			rut: '13.786.142-6',
			institution: 'Hospital del Profesor',
			city: 'Santiago',
			address: 'Alameda 4860, piso 5, Estación Central',
			specialty: 'Traumatología',
			category: 'A',
			place: 'Consulta',
			target: 1,
			visits: 0,
			history: [0, 1, 0, 1, 1, 1],
		},
		{
			id: 'cli-09',
			name: 'Centro Salud Mercedes',
			rut: '76.594.310-5',
			institution: 'Centro Salud Mercedes',
			city: 'Santiago',
			address: 'Av. Vicuña Mackenna 1365, local 8, Ñuñoa',
			specialty: 'Farmacia',
			category: 'A',
			place: 'Farmacia',
			target: 1,
			visits: 1,
			history: [1, 1, 1, 0, 1, 1],
		},
		{
			id: 'cli-10',
			name: 'Sofía Carolina Torres Morales',
			rut: '17.901.234-8',
			institution: 'RedSalud',
			city: 'Santiago',
			address: 'Av. El Bosque Norte 0177, consulta 604, Las Condes',
			specialty: 'Endocrinología',
			category: 'VIP',
			place: 'Consulta',
			target: 2,
			visits: 1,
			history: [2, 2, 1, 2, 2, 2],
		},
	];

	var reminders = [
		{
			id: 'rem-01',
			title: 'Confirmar disponibilidad',
			client: 'Dra. Paula Mena',
			due: '14 de junio',
			dueAt: '2026-06-14',
			status: 'Vencido',
			priority: 'Urgente',
			added: '10/06/2026',
			term: '14/06/2026',
			note: 'Confirmar disponibilidad para la próxima visita.',
			done: false,
		},
		{
			id: 'rem-02',
			title: 'Enviar material de apoyo',
			client: 'Dra. Camila Rojas',
			due: 'Hoy · 17:00',
			dueAt: '2026-06-17',
			status: 'Pendiente',
			priority: 'Alta',
			added: '15/06/2026',
			term: '17/06/2026',
			note: 'Enviar material clínico solicitado.',
			done: false,
		},
		{
			id: 'rem-03',
			title: 'Revisar rotación de producto',
			client: 'Farmacia Central',
			due: 'Mañana · 10:00',
			dueAt: '2026-06-18',
			status: 'Pendiente',
			priority: 'Normal',
			added: '16/06/2026',
			term: '18/06/2026',
			note: 'Validar disponibilidad y rotación de producto.',
			done: false,
		},
	];

	var birthdays = [
		{
			id: 'birth-01',
			name: 'Dra. María García',
			date: '18 de junio',
			remaining: 'En 2 días',
			days: 2,
			specialty: 'Pediatría',
		},
		{
			id: 'birth-02',
			name: 'Dr. Juan Pérez',
			date: '21 de junio',
			remaining: 'En 5 días',
			days: 5,
			specialty: 'Medicina interna',
		},
		{
			id: 'birth-03',
			name: 'Dra. Elena Rivas',
			date: '22 de junio',
			remaining: 'En 6 días',
			days: 6,
			specialty: 'Dermatología',
		},
		{
			id: 'birth-04',
			name: 'Dr. Carlos Mendoza',
			date: '23 de junio',
			remaining: 'En 7 días',
			days: 7,
			specialty: 'Cardiología',
		},
	];

	var birthdayDetails = [
		{ id: 'birth-01', name: 'Dra. María García', date: '18 de junio', remaining: 'En 2 días', days: 2 },
		{ id: 'birth-02', name: 'Dr. Juan Pérez', date: '21 de junio', remaining: 'En 5 días', days: 5 },
		{ id: 'birth-03', name: 'Dra. Elena Rivas', date: '22 de junio', remaining: 'En 6 días', days: 6 },
		{ id: 'birth-04', name: 'Dr. Carlos Mendoza', date: '23 de junio', remaining: 'En 7 días', days: 7 },
	];

	var appointments = [
		{
			id: 'apt-01',
			clientId: 'cli-01',
			cycle: 'C3 2026',
			site: 'Consulta Providencia',
			date: '2026-06-18',
			time: '10:00',
			type: 'Visita de seguimiento',
			note: 'Revisar respuesta a material clínico.',
			cancelled: false,
		},
		{
			id: 'apt-02',
			clientId: 'cli-04',
			cycle: 'C3 2026',
			site: 'Consulta Las Condes',
			date: '2026-06-18',
			time: '15:30',
			type: 'Visita programada',
			note: 'Actualizar preferencia de contacto.',
			cancelled: false,
		},
		{
			id: 'apt-03',
			clientId: 'cli-03',
			cycle: 'C3 2026',
			site: 'Farmacia Central',
			date: '2026-06-19',
			time: '11:00',
			type: 'Seguimiento comercial',
			note: 'Validar disponibilidad de producto.',
			cancelled: false,
		},
	];
	var stateKey = 'reflex360-demo-state';
	var initialClients = JSON.parse(JSON.stringify(clients));
	var initialAppointments = JSON.parse(JSON.stringify(appointments));

	function loadState() {
		try {
			var saved = JSON.parse(window.sessionStorage.getItem(stateKey));
			if (saved && Array.isArray(saved.clients) && Array.isArray(saved.appointments)) {
				clients = initialClients.map(function (client) {
					var savedClient = saved.clients.filter(function (item) {
						return item.id === client.id;
					})[0];
					return savedClient ? Object.assign({}, client, savedClient) : client;
				});
				appointments = saved.appointments;
			}
		} catch (error) {
			/* La demo continúa con el estado inicial. */
		}
	}

	function saveState() {
		try {
			window.sessionStorage.setItem(stateKey, JSON.stringify({ clients: clients, appointments: appointments }));
		} catch (error) {
			/* La demo continúa sin persistencia. */
		}
	}

	function getProfileDetails(client) {
		var targetSpecialties = {
			Cardiología: 'Cardiología intervencional',
			'Medicina interna': 'Medicina cardiovascular',
			Neurología: 'Neurociencias clínicas',
			Pediatría: 'Inmunología pediátrica',
			Dermatología: 'Dermatología clínica',
			Traumatología: 'Traumatología y ortopedia',
			Endocrinología: 'Diabetología',
			Farmacia: 'Gestión farmacéutica',
		};
		var contacts = {
			'cli-01': {
				email: 'camila.rojas@clinicaindisa.cl',
				additionalEmail: 'secretaria.cardio@clinicaindisa.cl',
				secretary: 'Josefa Silva',
				phone: '+56 2 2210 4000',
				alternativeAddress: 'Av. Apoquindo 2827, piso 6, Las Condes',
			},
			'cli-02': {
				email: 'mateo.silva@redsalud.cl',
				additionalEmail: 'contacto.interna@redsalud.cl',
				secretary: 'Daniela Pérez',
				phone: '+56 2 2901 1500',
				alternativeAddress: 'Av. Providencia 2350, consulta 302, Providencia',
			},
			'cli-03': {
				email: 'contacto@farmaciacentral.cl',
				additionalEmail: 'administracion@farmaciacentral.cl',
				secretary: 'No registrado',
				phone: '+56 2 2681 4510',
				alternativeAddress: 'Av. Matta 1140, local 3, Santiago',
			},
			'cli-04': {
				email: 'paula.mena@policenter.cl',
				additionalEmail: 'secretaria.neuro@policenter.cl',
				secretary: 'María José Rojas',
				phone: '+56 2 2714 9000',
				alternativeAddress: 'Av. Tobalaba 1210, consulta 406, Providencia',
			},
			'cli-05': {
				email: 'andres.castro@alemana.cl',
				additionalEmail: 'secretaria.pediatria@alemana.cl',
				secretary: 'Carolina Soto',
				phone: '+56 2 2210 1111',
				alternativeAddress: 'Av. Vitacura 6200, consulta 210, Vitacura',
			},
			'cli-06': {
				email: 'contacto@farmacialosrobles.cl',
				additionalEmail: 'administracion@farmacialosrobles.cl',
				secretary: 'No registrado',
				phone: '+56 2 2584 2210',
				alternativeAddress: 'Av. Grecia 8400, local 6, Peñalolén',
			},
			'cli-07': {
				email: 'valentina.soto@santamaria.cl',
				additionalEmail: 'secretaria.derma@santamaria.cl',
				secretary: 'Fernanda Castro',
				phone: '+56 2 2913 8000',
				alternativeAddress: 'Av. Santa María 1600, consulta 510, Providencia',
			},
			'cli-08': {
				email: 'lucas.herrera@hprofesor.cl',
				additionalEmail: 'secretaria.trauma@hprofesor.cl',
				secretary: 'Patricia Mena',
				phone: '+56 2 2640 7000',
				alternativeAddress: 'Av. Portugal 125, consulta 304, Santiago',
			},
			'cli-09': {
				email: 'contacto@centromercedes.cl',
				additionalEmail: 'administracion@centromercedes.cl',
				secretary: 'No registrado',
				phone: '+56 2 2556 1200',
				alternativeAddress: 'Av. Irarrázaval 3100, local 9, Ñuñoa',
			},
			'cli-10': {
				email: 'sofia.torres@redsalud.cl',
				additionalEmail: 'secretaria.endo@redsalud.cl',
				secretary: 'Paula Herrera',
				phone: '+56 2 2670 3210',
				alternativeAddress: 'Av. Kennedy 5413, consulta 701, Las Condes',
			},
		};
		return Object.assign({ targetSpecialty: targetSpecialties[client.specialty] || client.specialty }, contacts[client.id]);
	}

	function defaultNotes(client) {
		return [
			{
				id: client.id + '-note-01',
				cycle: 'C3 2026',
				title: 'Preferencia de contacto',
				addedAt: '16/06/2026',
				text: 'Prefiere coordinación por correo antes de una visita.',
			},
			{
				id: client.id + '-note-02',
				cycle: 'C2 2026',
				title: 'Material clínico',
				addedAt: '20/05/2026',
				text: 'Revisar material relacionado con su especialidad target.',
			},
			{
				id: client.id + '-note-03',
				cycle: 'C1 2026',
				title: 'Seguimiento de ciclo',
				addedAt: '10/04/2026',
				text: 'Mantener frecuencia acordada durante el siguiente ciclo.',
			},
		];
	}

	function defaultClientReminders(client) {
		return [
			{
				id: client.id + '-rem-01',
				cycle: 'C3 2026',
				priority: 'Alta',
				addedAt: '15/06/2026',
				dueAt: '20/06/2026',
				title: 'Enviar material de apoyo',
				text: 'Enviar información clínica solicitada durante la última visita.',
				done: false,
			},
			{
				id: client.id + '-rem-02',
				cycle: 'C2 2026',
				priority: 'Normal',
				addedAt: '18/05/2026',
				dueAt: '30/05/2026',
				title: 'Actualizar ficha clínica',
				text: 'Validar datos de contacto y preferencias del profesional.',
				done: true,
			},
			{
				id: client.id + '-rem-03',
				cycle: 'C1 2026',
				priority: 'Urgente',
				addedAt: '02/04/2026',
				dueAt: '12/04/2026',
				title: 'Confirmar disponibilidad',
				text: 'Confirmar disponibilidad para próxima visita.',
				done: false,
			},
		];
	}

	function defaultAttentionHours(client) {
		if (client.place === 'Farmacia') {
			return {
				Lunes: '09:00 - 18:00',
				Martes: '09:00 - 18:00',
				Miércoles: '09:00 - 18:00',
				Jueves: '09:00 - 18:00',
				Viernes: '09:00 - 17:00',
				Sábado: '10:00 - 13:00',
				Domingo: 'Sin atención',
			};
		}
		return {
			Lunes: '09:00 - 13:00',
			Martes: 'Sin atención',
			Miércoles: '10:00 - 14:00',
			Jueves: '09:00 - 13:00',
			Viernes: '08:00 - 12:00',
			Sábado: 'Sin atención',
			Domingo: 'Sin atención',
		};
	}

	function defaultAttentionSlots(client) {
		if (client.place === 'Farmacia') {
			return [
				{ id: 'slot-01', day: 'Lunes', start: '09:00', end: '13:00' },
				{ id: 'slot-02', day: 'Lunes', start: '14:00', end: '18:00' },
				{ id: 'slot-03', day: 'Martes', start: '09:00', end: '18:00' },
				{ id: 'slot-04', day: 'Miércoles', start: '09:00', end: '18:00' },
				{ id: 'slot-05', day: 'Jueves', start: '09:00', end: '18:00' },
				{ id: 'slot-06', day: 'Viernes', start: '09:00', end: '17:00' },
			];
		}
		return [
			{ id: 'slot-01', day: 'Lunes', start: '09:00', end: '13:00' },
			{ id: 'slot-02', day: 'Lunes', start: '15:00', end: '18:00' },
			{ id: 'slot-03', day: 'Miércoles', start: '10:00', end: '14:00' },
			{ id: 'slot-04', day: 'Jueves', start: '09:00', end: '13:00' },
			{ id: 'slot-05', day: 'Viernes', start: '08:00', end: '12:00' },
		];
	}

	function getClientRecord(clientId) {
		return (
			clients.filter(function (item) {
				return item.id === clientId;
			})[0] || null
		);
	}

	function ensureNotes(client) {
		if (!client.notes) {
			client.notes = defaultNotes(client);
		}
		return client.notes;
	}
	function ensureClientReminders(client) {
		if (!client.clientReminders) {
			client.clientReminders = defaultClientReminders(client);
		}
		return client.clientReminders;
	}
	function ensureAttentionSlots(client) {
		if (!client.attentionSlots) {
			client.attentionSlots = defaultAttentionSlots(client);
		}
		return client.attentionSlots;
	}

	function getClient(clientId) {
		var client = getClientRecord(clientId);
		if (!client) {
			return null;
		}
		var nextAppointment =
			appointments
				.filter(function (item) {
					return item.clientId === client.id;
				})
				.sort(function (first, second) {
					return (first.date + first.time).localeCompare(second.date + second.time);
				})[0] || null;
		return Object.assign({}, client, getProfileDetails(client), {
			assignedLocation: client.address,
			commune: client.place === 'Farmacia' ? 'Santiago' : 'Providencia',
			lastVisit: client.visits ? '16 de junio de 2026' : 'Sin visitas en el ciclo',
			nextAppointment: nextAppointment,
			attentionHours: client.attentionHours || defaultAttentionHours(client),
			attentionSlots: client.attentionSlots || defaultAttentionSlots(client),
			notes: client.notes || defaultNotes(client),
			clientReminders: client.clientReminders || defaultClientReminders(client),
			visitLog: (
				client.visitLog || [
					{
						cycle: 'C3 2026',
						date: '12/06/2026',
						time: '10:30',
						supervised: false,
						type: 'Visita registrada',
						result: 'Contacto realizado',
						site: client.address,
					},
				]
			).map(function (entry) {
				return Object.assign({ cycle: 'C3 2026', time: '10:30', supervised: false }, entry);
			}),
		});
	}

	function getClients() {
		return clients.map(function (client) {
			return getClient(client.id);
		});
	}

	function createVisit(clientId, data) {
		var client = getClientRecord(clientId);
		if (!client) {
			return null;
		}
		client.visits += 1;
		client.visitLog = client.visitLog || [
			{
				cycle: 'C3 2026',
				date: '12/06/2026',
				time: '10:30',
				supervised: false,
				type: 'Visita registrada',
				result: 'Contacto realizado',
				site: client.address,
			},
		];
		client.visitLog.unshift({
			cycle: 'C3 2026',
			date: data.date || '16/06/2026',
			time: data.time || '10:30',
			supervised: Boolean(data.supervised),
			type: data.type || 'Visita registrada',
			result: data.result || 'Contacto realizado',
			comment: data.comment || '',
			site: data.site || client.address,
		});
		saveState();
		return getClient(clientId);
	}

	function createAppointment(clientId, data) {
		var appointment = {
			id: 'apt-' + Date.now(),
			clientId: clientId,
			cycle: 'C3 2026',
			site: data.site,
			date: data.date,
			time: data.time,
			type: data.type,
			note: data.note || '',
			cancelled: false,
		};
		appointments.push(appointment);
		saveState();
		return appointment;
	}

	function createClientNote(clientId, data) {
		var client = getClientRecord(clientId);
		if (!client) {
			return null;
		}
		ensureNotes(client).unshift({
			id: 'note-' + Date.now(),
			cycle: 'C3 2026',
			title: data.title,
			addedAt: data.addedAt,
			text: data.text,
		});
		saveState();
		return getClient(clientId);
	}

	function updateClientNote(clientId, noteId, data) {
		var client = getClientRecord(clientId);
		var note =
			client &&
			ensureNotes(client).filter(function (item) {
				return item.id === noteId;
			})[0];
		if (!note) {
			return null;
		}
		Object.assign(note, { title: data.title, addedAt: data.addedAt, text: data.text });
		saveState();
		return getClient(clientId);
	}

	function deleteClientNote(clientId, noteId) {
		var client = getClientRecord(clientId);
		if (!client) {
			return;
		}
		client.notes = ensureNotes(client).filter(function (item) {
			return item.id !== noteId;
		});
		saveState();
	}

	function createClientReminder(clientId, data) {
		var client = getClientRecord(clientId);
		if (!client) {
			return null;
		}
		ensureClientReminders(client).unshift({
			id: 'client-rem-' + Date.now(),
			cycle: 'C3 2026',
			priority: data.priority,
			addedAt: data.addedAt,
			dueAt: data.dueAt,
			title: data.title,
			text: data.text,
			done: false,
		});
		saveState();
		return getClient(clientId);
	}

	function updateClientReminder(clientId, reminderId, data) {
		var client = getClientRecord(clientId);
		var reminder =
			client &&
			ensureClientReminders(client).filter(function (item) {
				return item.id === reminderId;
			})[0];
		if (!reminder) {
			return null;
		}
		Object.assign(reminder, {
			priority: data.priority,
			addedAt: data.addedAt,
			dueAt: data.dueAt,
			title: data.title,
			text: data.text,
		});
		saveState();
		return getClient(clientId);
	}

	function toggleClientReminder(clientId, reminderId) {
		var client = getClientRecord(clientId);
		var reminder =
			client &&
			ensureClientReminders(client).filter(function (item) {
				return item.id === reminderId;
			})[0];
		if (!reminder || reminder.done) {
			return null;
		}
		reminder.done = true;
		saveState();
		return getClient(clientId);
	}

	function deleteClientReminder(clientId, reminderId) {
		var client = getClientRecord(clientId);
		if (!client) {
			return;
		}
		client.clientReminders = ensureClientReminders(client).filter(function (item) {
			return item.id !== reminderId;
		});
		saveState();
	}

	function updateVisit(clientId, index, data) {
		var client = getClientRecord(clientId);
		if (!client) {
			return null;
		}
		if (!client.visitLog) {
			client.visitLog = [
				{
					cycle: 'C3 2026',
					date: '12/06/2026',
					time: '10:30',
					supervised: false,
					type: 'Visita registrada',
					result: 'Contacto realizado',
					site: client.address,
				},
			];
		}
		if (!client.visitLog[index]) {
			return null;
		}
		Object.assign(client.visitLog[index], {
			date: data.date,
			time: data.time,
			supervised: Boolean(data.supervised),
			type: data.type,
			result: data.result,
			comment: data.comment || '',
		});
		saveState();
		return getClient(clientId);
	}

	function saveAttentionSlot(clientId, slotId, data) {
		var client = getClientRecord(clientId);
		if (!client) {
			return null;
		}
		var slots = ensureAttentionSlots(client);
		var slot =
			slotId &&
			slots.filter(function (item) {
				return item.id === slotId;
			})[0];
		if (slot) {
			Object.assign(slot, data);
		} else {
			slots.push({ id: 'slot-' + Date.now(), day: data.day, start: data.start, end: data.end });
		}
		saveState();
		return getClient(clientId);
	}

	function deleteAttentionSlot(clientId, slotId) {
		var client = getClientRecord(clientId);
		if (!client) {
			return;
		}
		client.attentionSlots = ensureAttentionSlots(client).filter(function (slot) {
			return slot.id !== slotId;
		});
		saveState();
	}

	function getAppointments() {
		return appointments.slice().sort(function (first, second) {
			return (first.date + first.time).localeCompare(second.date + second.time);
		});
	}

	function updateAppointment(appointmentId, data) {
		var appointment = appointments.filter(function (item) {
			return item.id === appointmentId;
		})[0];
		if (!appointment || appointment.cancelled) {
			return null;
		}
		Object.assign(appointment, {
			date: data.date,
			time: data.time,
			type: data.type,
			note: data.note || '',
			site: data.site || appointment.site,
		});
		saveState();
		return appointment;
	}

	function cancelAppointment(appointmentId) {
		var appointment = appointments.filter(function (item) {
			return item.id === appointmentId;
		})[0];
		if (!appointment || appointment.cancelled) {
			return null;
		}
		appointment.cancelled = true;
		saveState();
		return appointment;
	}

	loadState();

	function getClientProgress(client) {
		var completed = Math.min(client.visits, client.target);
		return {
			completed: completed,
			pending: Math.max(client.target - client.visits, 0),
			revisits: Math.max(client.visits - client.target, 0),
			coverage: client.target ? Math.min(Math.round((completed / client.target) * 100), 100) : 0,
			frequencyMet: completed === client.target,
		};
	}

	function filterByPlace(items, place) {
		return place === 'Todos'
			? items.slice()
			: items.filter(function (item) {
					return item.place === place;
				});
	}

	function sortByDueDate(items) {
		return items.slice().sort(function (first, second) {
			return first.dueAt.localeCompare(second.dueAt);
		});
	}

	function getUpcomingBirthdays() {
		return birthdays
			.filter(function (birthday) {
				return birthday.days <= 7;
			})
			.sort(function (first, second) {
				return first.days - second.days;
			});
	}

	function getDashboard(place) {
		var selectedClients = filterByPlace(clients, place || 'Todos');
		var target = 0;
		var completed = 0;
		var revisits = 0;
		selectedClients.forEach(function (client) {
			var progress = getClientProgress(client);
			target += client.target;
			completed += progress.completed;
			revisits += progress.revisits;
		});
		return {
			clients: clients.slice(),
			birthdays: getUpcomingBirthdays().slice(0, 4),
			birthdayDetails: birthdayDetails
				.filter(function (birthday) {
					return birthday.days <= 7;
				})
				.sort(function (first, second) {
					return first.days - second.days;
				}),
			reminders: sortByDueDate(
				reminders.filter(function (reminder) {
					return !reminder.done;
				}),
			).slice(0, 3),
			reminderDetails: sortByDueDate(
				reminders.filter(function (reminder) {
					return !reminder.done;
				}),
			),
			birthdayAlerts: getUpcomingBirthdays().filter(function (birthday) {
				return birthday.days <= 3;
			}),
			metrics: {
				coverage: target ? Math.min(Math.round((completed / target) * 100), 100) : 0,
				totalClients: selectedClients.length,
				target: target,
				completed: completed,
				pending: Math.max(target - completed, 0),
				revisits: revisits,
				supervisedVisits: place === 'Farmacia' ? 1 : place === 'Consulta' ? 2 : 3,
			},
		};
	}

	var supervisorTeam = [
		{
			id: 'vm-01',
			name: 'Lucía Fernanda Morales Soto',
			rut: '15.824.761-3',
			initials: 'LM',
			zone: 'Zona Centro',
			clients: 10,
			coverage: 68,
			completed: 13,
			target: 19,
			pending: 6,
			revisits: 1,
			supervised: 3,
			registered: 14,
			planned: 5,
			critical: 2,
			hasProfile: true,
		},
		{
			id: 'vm-02',
			name: 'Diego Esteban Álvarez Rojas',
			rut: '17.294.630-8',
			initials: 'DA',
			zone: 'Zona Norte',
			clients: 12,
			coverage: 76,
			completed: 19,
			target: 25,
			pending: 6,
			revisits: 2,
			supervised: 2,
			registered: 21,
			planned: 7,
			critical: 1,
			hasProfile: true,
		},
		{
			id: 'vm-03',
			name: 'Sofía Isabel Ramírez Silva',
			rut: '16.705.482-1',
			initials: 'SR',
			zone: 'Zona Centro',
			clients: 9,
			coverage: 82,
			completed: 14,
			target: 17,
			pending: 3,
			revisits: 3,
			supervised: 4,
			registered: 17,
			planned: 4,
			critical: 0,
			hasProfile: true,
		},
		{
			id: 'vm-04',
			name: 'Tomás Ignacio Fuentes Vera',
			rut: '18.316.954-6',
			initials: 'TF',
			zone: 'Zona Sur',
			clients: 11,
			coverage: 57,
			completed: 12,
			target: 21,
			pending: 9,
			revisits: 0,
			supervised: 1,
			registered: 12,
			planned: 6,
			critical: 3,
			hasProfile: true,
		},
		{
			id: 'vm-05',
			name: 'Valentina Paz Contreras Díaz',
			rut: '14.968.243-5',
			initials: 'VC',
			zone: 'Zona Oriente',
			clients: 13,
			coverage: 91,
			completed: 21,
			target: 23,
			pending: 2,
			revisits: 2,
			supervised: 5,
			registered: 23,
			planned: 8,
			critical: 0,
			hasProfile: false,
		},
		{
			id: 'vm-06',
			name: 'Matías Andrés Pino Castillo',
			rut: '19.082.714-2',
			initials: 'MP',
			zone: 'Zona Norte',
			clients: 8,
			coverage: 63,
			completed: 10,
			target: 16,
			pending: 6,
			revisits: 1,
			supervised: 1,
			registered: 11,
			planned: 3,
			critical: 2,
			hasProfile: false,
		},
		{
			id: 'vm-07',
			name: 'Fernanda Isabel López Muñoz',
			rut: '16.427.590-4',
			initials: 'FL',
			zone: 'Zona Centro',
			clients: 14,
			coverage: 79,
			completed: 19,
			target: 24,
			pending: 5,
			revisits: 2,
			supervised: 3,
			registered: 21,
			planned: 6,
			critical: 1,
			hasProfile: false,
		},
		{
			id: 'vm-08',
			name: 'Javier Antonio Castro León',
			rut: '15.734.680-9',
			initials: 'JC',
			zone: 'Zona Sur',
			clients: 10,
			coverage: 52,
			completed: 11,
			target: 21,
			pending: 10,
			revisits: 0,
			supervised: 2,
			registered: 11,
			planned: 4,
			critical: 4,
			hasProfile: false,
		},
		{
			id: 'vm-09',
			name: 'Camila Andrea Vega Morales',
			rut: '18.651.329-7',
			initials: 'CV',
			zone: 'Zona Oriente',
			clients: 12,
			coverage: 87,
			completed: 20,
			target: 23,
			pending: 3,
			revisits: 3,
			supervised: 4,
			registered: 23,
			planned: 7,
			critical: 0,
			hasProfile: false,
		},
		{
			id: 'vm-10',
			name: 'Rodrigo Felipe Salas Pérez',
			rut: '13.945.712-6',
			initials: 'RS',
			zone: 'Zona Norte',
			clients: 9,
			coverage: 71,
			completed: 12,
			target: 17,
			pending: 5,
			revisits: 1,
			supervised: 2,
			registered: 13,
			planned: 5,
			critical: 1,
			hasProfile: false,
		},
		{
			id: 'vm-11',
			name: 'Carolina Beatriz Rivas Soto',
			rut: '17.263.841-0',
			initials: 'CR',
			zone: 'Zona Centro',
			clients: 11,
			coverage: 74,
			completed: 14,
			target: 19,
			pending: 5,
			revisits: 1,
			supervised: 3,
			registered: 15,
			planned: 5,
			critical: 1,
			hasProfile: false,
		},
		{
			id: 'vm-12',
			name: 'Nicolás Eduardo Herrera Campos',
			rut: '16.108.457-8',
			initials: 'NH',
			zone: 'Zona Sur',
			clients: 10,
			coverage: 60,
			completed: 12,
			target: 20,
			pending: 8,
			revisits: 0,
			supervised: 1,
			registered: 12,
			planned: 4,
			critical: 3,
			hasProfile: false,
		},
	];
	var supervisorRequests = [
		{ id: 'req-01', type: 'Modificación', date: '10/06/2026', status: 'Pendiente', visitador: 'Lucía Fernanda Morales Soto', client: { name: 'Camila Fernanda Rojas Muñoz', rut: '16.849.325-7', place: 'Consulta', address: 'Av. Santa María 1810, piso 5, Providencia' }, changes: [{ field: 'Correo profesional', previous: 'camila.rojas@clinicindisa.cl', next: 'camila.rojas@clinicalindisa.cl' }, { field: 'Teléfono secretaria', previous: '+56 2 2345 1180', next: '+56 2 2345 1192' }] },
		{ id: 'req-02', type: 'Alta', date: '12/06/2026', status: 'Pendiente', visitador: 'Diego Esteban Álvarez Rojas', client: { rut: '17.965.284-1', name: 'Nicolás Alejandro Vega Fuentes', place: 'Consulta', category: 'A', specialty: 'Gastroenterología', institution: 'Clínica Santa Blanca', address: 'Av. Apoquindo 3150, consulta 607', region: 'Región Metropolitana', province: 'Santiago', commune: 'Las Condes' } },
		{ id: 'req-03', type: 'Baja', date: '14/06/2026', status: 'Pendiente', visitador: 'Tomás Ignacio Fuentes Vera', client: { rut: '77.203.651-9', name: 'Farmacia Los Robles', place: 'Farmacia', address: 'Av. Ossa 241, local 4', region: 'Región Metropolitana' }, reason: 'Cierre definitivo del local informado por la administración.' },
		{ id: 'req-04', type: 'Modificación', date: '06/06/2026', status: 'Aprobada', visitador: 'Sofía Isabel Ramírez Silva', client: { name: 'Valentina Isabel Soto Ramírez', rut: '18.224.567-3', place: 'Consulta', address: 'Av. Santa María 0500, consulta 702, Recoleta' }, changes: [{ field: 'Dirección de consulta', previous: 'Av. Santa María 0500, consulta 604', next: 'Av. Santa María 0500, consulta 702' }] },
		{ id: 'req-05', type: 'Alta', date: '08/06/2026', status: 'Rechazada', rejectionReason: 'El RUT ingresado no coincide con el documento adjunto. Verifica el dato y vuelve a enviar la solicitud.', visitador: 'Lucía Fernanda Morales Soto', client: { rut: '18.503.871-2', name: 'María José Paredes Morales', place: 'Consulta', category: 'VIP', specialty: 'Reumatología', institution: 'RedSalud Vitacura', address: 'Av. Vitacura 5250, consulta 301', region: 'Región Metropolitana', province: 'Santiago', commune: 'Vitacura' } },
	];
	var initialSupervisorRequests = JSON.parse(JSON.stringify(supervisorRequests));

	function getSupervisorDashboard(place) {
		var totals = supervisorTeam.reduce(
			function (result, member) {
				result.clients += member.clients;
				result.completed += member.completed;
				result.target += member.target;
				result.pending += member.pending;
				result.revisits += member.revisits;
				result.supervised += member.supervised;
				result.registered += member.registered;
				result.planned += member.planned;
				result.critical += member.critical;
				return result;
			},
			{
				clients: 0,
				completed: 0,
				target: 0,
				pending: 0,
				revisits: 0,
				supervised: 0,
				registered: 0,
				planned: 0,
				critical: 0,
			},
		);
		if (place === 'Consulta' || place === 'Farmacia') {
			var ratio = place === 'Consulta' ? 0.74 : 0.26;
			totals.clients = Math.round(totals.clients * ratio);
			totals.target = Math.round(totals.target * ratio);
			totals.completed = Math.round(totals.completed * ratio);
			totals.revisits = Math.round(totals.revisits * ratio);
			totals.supervised = Math.round(totals.supervised * ratio);
			totals.registered = totals.completed + totals.revisits;
			totals.pending = Math.max(totals.target - totals.completed, 0);
		}
		totals.coverage = Math.round((totals.completed / totals.target) * 100);
		return { metrics: totals, team: supervisorTeam.slice(), requests: supervisorRequests.slice() };
	}

	function resolveSupervisorRequest(id, approved, rejectionReason) {
		supervisorRequests.forEach(function (request) {
			if (request.id === id && request.status === 'Pendiente') {
				request.status = approved ? 'Aprobada' : 'Rechazada';
				if (!approved) { request.rejectionReason = rejectionReason || 'Sin motivo informado.'; }
			}
		});
		return getSupervisorDashboard();
	}

	window.ReflexMockData = {
		currentCycle: { id: 'C3-2026', name: 'Ciclo C3 2026', active: true, start: '2026-06-01', end: '2026-06-30' },
		users: {
			visitador: {
				name: 'Lucía Morales',
				role: 'Visitador médico',
				company: 'Laboratorios Andina',
				zone: 'Zona Centro',
				initials: 'LM',
			},
			supervisor: {
				name: 'Martín Reyes',
				role: 'Supervisor',
				company: 'Laboratorios Andina',
				zone: 'Zona Centro',
				initials: 'MR',
			},
			admin: {
				name: 'Paula Ibáñez',
				role: 'Administrador Reflex 360',
				company: 'Reflex 360',
				zone: 'Contexto global',
				initials: 'PI',
			},
		},
		getClientProgress: getClientProgress,
		getClients: getClients,
		getClient: getClient,
		createVisit: createVisit,
		updateVisit: updateVisit,
		createClientNote: createClientNote,
		updateClientNote: updateClientNote,
		deleteClientNote: deleteClientNote,
		createClientReminder: createClientReminder,
		updateClientReminder: updateClientReminder,
		toggleClientReminder: toggleClientReminder,
		deleteClientReminder: deleteClientReminder,
		saveAttentionSlot: saveAttentionSlot,
		deleteAttentionSlot: deleteAttentionSlot,
		createAppointment: createAppointment,
		updateAppointment: updateAppointment,
		cancelAppointment: cancelAppointment,
		getAppointments: getAppointments,
		getDashboard: getDashboard,
		getSupervisorDashboard: getSupervisorDashboard,
		resolveSupervisorRequest: resolveSupervisorRequest,
		completeReminder: function (id) {
			reminders.forEach(function (reminder) {
				if (reminder.id === id) {
					reminder.done = true;
				}
			});
		},
		reset: function () {
			reminders.forEach(function (reminder) {
				reminder.done = false;
			});
			clients = JSON.parse(JSON.stringify(initialClients));
			appointments = JSON.parse(JSON.stringify(initialAppointments));
			supervisorRequests = JSON.parse(JSON.stringify(initialSupervisorRequests));
			try {
				window.sessionStorage.removeItem(stateKey);
			} catch (error) {
				/* La demo continúa sin persistencia. */
			}
		},
	};
})();
