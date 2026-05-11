// Sistema de navegación de vistas
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav__link');
    const vistas = document.querySelectorAll('.view');

    // Evento para los enlaces del header
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const nombreVista = link.dataset.vista;

            // Remover clase active de todos los enlaces
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Ocultar todas las vistas
            vistas.forEach(vista => vista.classList.remove('active'));

            // Mostrar la vista seleccionada
            const vistaActiva = document.getElementById(nombreVista);
            if (vistaActiva) {
                vistaActiva.classList.add('active');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // Activar el primer link por defecto
    if (navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }

    // Tabla de vehículos por hora
    const vehicleTable = document.getElementById('vehicle-table');
    if (vehicleTable) {
        const hours = ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00'];

        const table = document.createElement('table');
        table.className = 'table-vehicles';

        const thead = document.createElement('thead');
        const headRow = document.createElement('tr');
        ['Hora', 'Vehículos'].forEach(text => {
            const th = document.createElement('th');
            th.textContent = text;
            headRow.appendChild(th);
        });
        thead.appendChild(headRow);
        table.appendChild(thead);

        const tbody = document.createElement('tbody');
        hours.forEach(hour => {
            const row = document.createElement('tr');
            const timeCell = document.createElement('td');
            timeCell.textContent = hour;
            const valueCell = document.createElement('td');
            valueCell.textContent = '0';
            row.appendChild(timeCell);
            row.appendChild(valueCell);
            tbody.appendChild(row);
        });
        table.appendChild(tbody);
        vehicleTable.appendChild(table);

        function updateTable() {
            const rows = tbody.querySelectorAll('tr');
            rows.forEach((row, index) => {
                const valueCell = row.querySelector('td:nth-child(2)');
                const count = Math.floor(Math.random() * 250) + 50;
                valueCell.textContent = count;
            });
        }

        updateTable();
        // setInterval(updateTable, 5000); // Removido para que no se actualice
    }

    // Inicializar el mapa
    const map = L.map('map').setView([38.8781, -6.9707], 13); // Centro en Badajoz

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Agregar marcadores para sensores de tráfico
    const sensors = [
        { lat: 38.8781, lng: -6.9707, name: 'Centro de Badajoz' },
        { lat: 38.8800, lng: -6.9650, name: 'Avenida de Elvas' },
        { lat: 38.8750, lng: -6.9750, name: 'Paseo de San Francisco' }
    ];

    sensors.forEach(sensor => {
        L.marker([sensor.lat, sensor.lng]).addTo(map)
            .bindPopup(`<b>${sensor.name}</b><br>Sensor de tráfico activo.`);
    });
});

