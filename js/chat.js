const chatBody = document.getElementById('chatBody');
const userInput = document.getElementById('userInput');

// Enviar mensaje al presionar Enter
function handleEnter(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
}

// Enviar mensaje desde botón o input
function sendMessage() {
    const text = userInput.value.trim();
    if (text !== "") {
        // 1. Agregar mensaje del usuario
        addMessage(text, 'user');
        userInput.value = '';
        
        // 2. Simular respuesta del bot después de 1 segundo
        setTimeout(() => {
            getBotResponse(text);
        }, 1000);
    }
}

// Función para enviar mensajes desde los botones rápidos
function sendQuickMsg(text) {
    addMessage(text, 'user');
    setTimeout(() => {
        getBotResponse(text);
    }, 1000);
}

// Agregar burbuja al chat
function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);
    
    const bubble = document.createElement('div');
    bubble.classList.add('msg-bubble');
    bubble.innerText = text;
    
    msgDiv.appendChild(bubble);
    
    // Insertamos antes de los botones de sugerencia (si quieres mantenerlos abajo)
    // o simplemente al final del container
    const quickReplies = document.getElementById('quickReplies');
    chatBody.insertBefore(msgDiv, quickReplies);
    
    // Auto-scroll hacia abajo
    chatBody.scrollTop = chatBody.scrollHeight;
}

// Lógica básica de respuestas del Bot
function getBotResponse(input) {
    let response = "";
    input = input.toLowerCase();

    if (input.includes('cita') || input.includes('reserva')) {
        response = "Para reservar una cita, puedes ir a la sección 'Staff Médico', elegir a tu doctor y ver sus horarios disponibles. ¿Quieres que te lleve allí?";
        // Aquí podrías agregar lógica para redirigir si dice "sí"
    } 
    else if (input.includes('receta') || input.includes('medicamento')) {
        response = "Puedes ver tu historial de recetas y consultar precios en farmacias cercanas ingresando a la sección 'Mis Recetas' en el menú superior.";
    }
    else if (input.includes('horario') || input.includes('hora')) {
        response = "Atendemos de Lunes a Sábado de 8:00 AM a 8:00 PM. Las emergencias se atienden las 24 horas.";
    }
    else if (input.includes('hola') || input.includes('buenos')) {
        response = "¡Hola! ¿Cómo estás? Espero poder ayudarte con tus consultas médicas hoy.";
    }
    else if (input.includes('gracias')) {
        response = "¡De nada! Recuerda que en SanaSana tu salud es lo primordial. 💙";
    }
    else if (input.includes('asesor') || input.includes('humano')) {
        response = "Estoy transfiriendo tu chat a un asesor especializado. El tiempo de espera aproximado es de 2 minutos...";
    }
    else {
        response = "Entiendo. Para darte una mejor información, por favor selecciona una de las opciones rápidas o contáctanos al (01) 411-8000.";
    }

    addMessage(response, 'bot');
}