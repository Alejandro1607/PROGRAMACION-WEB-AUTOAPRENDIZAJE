/**
 * Hotel Salar de Oro - JavaScript
 * Validación del formulario, fecha mínima automática y mensajes de feedback
 */

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('mainForm');
    const mensaje = document.getElementById('mensaje');
    const inputFecha = document.getElementById('fecha');

    if (!form || !mensaje) return;

    // Establecer fecha mínima de hoy en el calendario
    if (inputFecha) {
        const hoyISO = new Date().toISOString().split('T')[0];
        inputFecha.setAttribute('min', hoyISO);
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const contrasena = document.getElementById('contrasena').value;
        const fecha = inputFecha ? inputFecha.value : '';
        const habitacion = document.getElementById('habitacion').value;
        const estadia = form.querySelector('input[name="estadia"]:checked');
        const codigoPromo = document.getElementById('codigo').value.trim();

        if (!nombre || !correo || !contrasena || !fecha || !habitacion || !estadia) {
            mostrarMensaje('Por favor completa todos los campos obligatorios marcados con (*).', 'error');
            return;
        }

        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexCorreo.test(correo)) {
            mostrarMensaje('Por favor ingresa un correo electrónico válido.', 'error');
            return;
        }

        if (contrasena.length < 6) {
            mostrarMensaje('La contraseña debe tener al menos 6 caracteres.', 'error');
            return;
        }

        // Validar que la fecha no sea anterior a hoy
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const fechaLlegada = new Date(fecha + 'T00:00:00');

        if (fechaLlegada < hoy) {
            mostrarMensaje('La fecha de llegada no puede ser anterior a hoy.', 'error');
            return;
        }

        // Recoger servicios adicionales
        const servicios = [];
        form.querySelectorAll('input[name="servicios"]:checked').forEach(function (cb) {
            servicios.push(cb.value);
        });

        const nombresHabitacion = {
            individual: 'Habitación Individual (Bs. 250 / noche)',
            doble: 'Habitación Doble (Bs. 380 / noche)',
            suite: 'Suite Salar de Oro (Bs. 650 / noche)'
        };

        let resumen =
            '<strong>¡Solicitud de reserva enviada con éxito!</strong><br><br>' +
            '<strong>Huésped:</strong> ' + escaparHTML(nombre) + '<br>' +
            '<strong>Correo:</strong> ' + escaparHTML(correo) + '<br>' +
            '<strong>Fecha de llegada:</strong> ' + escaparHTML(fecha) + '<br>' +
            '<strong>Habitación:</strong> ' + (nombresHabitacion[habitacion] || escaparHTML(habitacion)) + '<br>' +
            '<strong>Motivo:</strong> ' + escaparHTML(estadia.value);

        if (servicios.length > 0) {
            resumen += '<br><strong>Servicios extra:</strong> ' + servicios.map(escaparHTML).join(', ');
        }

        if (codigoPromo) {
            resumen += '<br><strong>Código aplicado:</strong> ' + escaparHTML(codigoPromo);
        }

        mostrarMensaje(resumen, 'exito');
    });

    form.addEventListener('reset', function () {
        mensaje.className = '';
        mensaje.style.display = 'none';
        mensaje.innerHTML = '';
    });

    function mostrarMensaje(html, tipo) {
        mensaje.innerHTML = html;
        mensaje.className = tipo;
        mensaje.style.display = 'block';
        mensaje.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function escaparHTML(texto) {
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    }
});
