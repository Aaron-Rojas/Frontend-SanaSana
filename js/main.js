
function showAlert(mensaje) {
    alert("Navegando a: " + mensaje);
}
/* --- FUNCIÓN 1: Guardar datos desde Reserva --- */
function procesarReserva() {
    // 1. Validar que los elementos existen (opcional pero recomendado)
    const doctorSelect = document.getElementById('res-doctor');
    const doctorTexto = doctorSelect.options[doctorSelect.selectedIndex].text;

    // 2. Capturamos los valores
    const datosCita = {
        paciente: document.getElementById('res-nombres').value + ' ' + document.getElementById('res-apellidos').value,
        especialidad: document.getElementById('res-especialidad').value,
        servicio: document.getElementById('res-servicio').value,
        fecha: document.getElementById('res-fecha').value,
        doctor: doctorTexto, // Usamos la variable capturada arriba
        turno: document.getElementById('res-turno').value,
        hora: document.getElementById('res-hora').value,
        provincia: document.getElementById('res-provincia').value,
        sede: document.getElementById('res-sede').value,
        pago: document.getElementById('res-pago').value,
        codigo: 'CITA-' + Math.floor(Math.random() * 10000)
    };

    // 3. Guardamos la CITA FINAL
    localStorage.setItem('cita_sana_sana', JSON.stringify(datosCita));

    // 4. LIMPIEZA: Borramos el "doctor temporal" que vino de la página anterior
    // para que si el usuario hace otra reserva, no se le autoseleccione el anterior
    localStorage.removeItem('doctor_seleccionado');

    // 5. Redirigimos
    window.location.href = 'confirmacion.html';
}

/* --- FUNCIÓN 2: Cargar datos en Confirmación --- */
function cargarConfirmacion() {
    // 1. Recuperamos los datos
    const datosGuardados = localStorage.getItem('cita_sana_sana');
    
    // Si no hay datos (alguien entró directo al link), redirigir al inicio
    if (!datosGuardados) {
        window.location.href = '../index.html';
        return;
    }

    const datos = JSON.parse(datosGuardados);

    // 2. Inyectamos los datos en los spans del HTML
    // Usaremos una función auxiliar segura por si algún dato falta
    setText('conf-paciente', datos.paciente);
    setText('conf-especialidad', datos.especialidad);
    setText('conf-servicio', datos.servicio);
    setText('conf-fecha', datos.fecha);
    setText('conf-doctor', datos.doctor);
    setText('conf-turno', datos.turno);
    setText('conf-hora', datos.hora);
    setText('conf-provincia', datos.provincia);
    setText('conf-sede', datos.sede);
    setText('conf-pago', datos.pago);
    setText('conf-codigo', datos.codigo);
}

// Función auxiliar para evitar errores si el ID no existe
function setText(id, valor) {
    const el = document.getElementById(id);
    if (el) el.innerText = valor || '-';
}