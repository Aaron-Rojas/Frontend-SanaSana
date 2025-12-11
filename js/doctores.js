// Obtener elementos del DOM
const modal = document.getElementById('scheduleModal');
const modalDocName = document.getElementById('modalDoctorName');
const modalSpecialty = document.getElementById('modalSpecialty');

// Función para abrir el modal
function openModal(name, specialty) {
    // Actualizamos el contenido del modal con los datos del doctor clickeado
    modalDocName.innerText = name;
    modalSpecialty.innerText = specialty;
    
    // Mostramos el modal usando Flex para centrarlo
    modal.style.display = 'flex';
}

// Función para cerrar el modal
function closeModal() {
    modal.style.display = 'none';
}

// Cerrar si se hace clic fuera de la caja blanca
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Redirigir a reserva
function goToReserva() {
    // Opcional: Podrías guardar el nombre del doctor en localStorage aquí
    // para que aparezca seleccionado en la siguiente página.
    const docName = modalDocName.innerText;
    localStorage.setItem('doctor_seleccionado', docName);
    
    window.location.href = 'reserva.html';
}