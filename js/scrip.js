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
});
