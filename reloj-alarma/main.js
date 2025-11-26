/* ========================================
   RELOJ DIGITAL INTERACTIVO CON ALARMA
   Funcionalidad completa con JavaScript vanilla
   ======================================== */

// =========== ESTADO DE LA APLICACIÓN ===========
// Objeto que mantiene el estado global
const estado = {
    horaAlarma: null,           // Hora configurada para la alarma (HH:MM)
    alarmaActiva: false,        // ¿La alarma está activada?
    modo24h: true,              // ¿Mostrar en formato 24h?
    alarmaSonada: false,        // ¿La alarma ya sonó?
    intervaloReloj: null        // ID del intervalo para poder limpiarlo
};

// Meses en español para la fecha
const meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

// Días de la semana en español
const diasSemana = [
    'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'
];

// =========== REFERENCIAS A ELEMENTOS DEL DOM ===========
// Seleccionar todos los elementos HTML que usaremos
const elementos = {
    reloj: document.getElementById('reloj'),
    fecha: document.getElementById('fecha'),
    saludo: document.getElementById('saludo'),
    horaAlarmaInput: document.getElementById('horaAlarma'),
    btnEstablecerAlarma: document.getElementById('btnEstablecerAlarma'),
    btnCancelarAlarma: document.getElementById('btnCancelarAlarma'),
    btnModo: document.getElementById('btnModo'),
    indicadorAlarma: document.getElementById('indicadorAlarma'),
    textoAlarma: document.getElementById('textoAlarma'),
    notificacion: document.getElementById('notificacion'),
    horaAlarmaSonada: document.getElementById('horaAlarmaSonada'),
    btnDismiss: document.getElementById('btnDismiss'),
    audioAlarma: document.getElementById('audioAlarma')
};

/**
 * Valida si una hora (HH:MM) es futura respecto a la hora actual
 * @param {string} horaStr - Hora en formato HH:MM
 * @returns {boolean} - true si es futura, false si es pasada
 */
function esHoraFutura(horaStr) {
    const [horas, minutos] = horaStr.split(':').map(Number);
    const ahora = new Date();
    const horaActual = ahora.getHours();
    const minutosActuales = ahora.getMinutes();
    
    // Convertir a minutos totales para comparar
    const minutosAlarma = horas * 60 + minutos;
    const minutosAhora = horaActual * 60 + minutosActuales;
    
    return minutosAlarma > minutosAhora;
}

/**
 * Obtiene el saludo según la hora del día
 * @returns {string} - Saludo (Buenos días, Buenas tardes, Buenas noches)
 */
function obtenerSaludo() {
    const hora = new Date().getHours();
    
    if (hora >= 6 && hora < 12) {
        return '🌅 Buenos días';
    } else if (hora >= 12 && hora < 18) {
        return '☀️ Buenas tardes';
    } else {
        return '🌙 Buenas noches';
    }
}

/**
 * Formatea un número a dos dígitos (ej: 5 -> "05")
 * @param {number} num - Número a formatear
 * @returns {string} - Número formateado con ceros a la izquierda
 */
function formatearDosDigitos(num) {
    return num.toString().padStart(2, '0');
}

/**
 * Obtiene la hora formateada en HH:MM:SS
 * @returns {string} - Hora en formato HH:MM:SS
 */
function obtenerHoraFormateada() {
    const ahora = new Date();
    let horas = ahora.getHours();
    const minutos = ahora.getMinutes();
    const segundos = ahora.getSeconds();
    
    // Si estamos en modo 12h, convertir a ese formato
    if (!estado.modo24h) {
        horas = horas % 12 || 12; // 0:00 se convierte en 12:00
    }
    
    return `${formatearDosDigitos(horas)}:${formatearDosDigitos(minutos)}:${formatearDosDigitos(segundos)}`;
}

/**
 * Obtiene la fecha formateada en español
 * Ej: "Lunes, 26 de Noviembre de 2024"
 * @returns {string} - Fecha formateada
 */
function obtenerFechaFormateada() {
    const ahora = new Date();
    const diaSemana = diasSemana[ahora.getDay()];
    const dia = formatearDosDigitos(ahora.getDate());
    const mes = meses[ahora.getMonth()];
    const año = ahora.getFullYear();
    
    return `${diaSemana}, ${dia} de ${mes} de ${año}`;
}

/**
 * Actualiza el display del reloj en la pantalla
 * Se ejecuta cada segundo mediante setInterval
 */
function actualizarReloj() {
    // Actualizar hora
    elementos.reloj.textContent = obtenerHoraFormateada();
    
    // Actualizar fecha
    elementos.fecha.textContent = obtenerFechaFormateada();
    
    // Actualizar saludo
    elementos.saludo.textContent = obtenerSaludo();
    
    // Verificar si la alarma debe sonar
    verificarAlarma();
}

/**
 * Verifica si la hora actual coincide con la hora de alarma configurada
 * Si coincide, activa la alarma
 */
function verificarAlarma() {
    // Solo verificar si hay alarma activa y aún no ha sonado
    if (!estado.alarmaActiva || estado.alarmaSonada) {
        return;
    }
    
    const ahora = new Date();
    const horaActual = `${formatearDosDigitos(ahora.getHours())}:${formatearDosDigitos(ahora.getMinutes())}`;
    
    // Comparar hora actual con la alarma configurada
    if (horaActual === estado.horaAlarma) {
        activarAlarma();
    }
}

/**
 * Activa la alarma: muestra notificación, reproducción de sonido y animación
 */
function activarAlarma() {
    // Marcar que la alarma ya sonó para evitar que suene múltiples veces
    estado.alarmaSonada = true;
    
    // Agregar clase de parpadeo al reloj
    elementos.reloj.classList.add('alarma-sonando');
    
    // Mostrar notificación
    elementos.notificacion.classList.remove('oculto');
    elementos.horaAlarmaSonada.textContent = `Hora: ${estado.horaAlarma}`;
    
    // Intentar reproducir sonido (usando alert como simulación)
    reproducirAlarmaAudio();
    
    // Crear vibración si el dispositivo la soporta
    if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
    }
    
    console.log(`⏰ ¡ALARMA! Hora: ${estado.horaAlarma}`);
}

/**
 * Reproduce el sonido de alarma
 * Usa una simulación con alert, pero también intenta con audio
 */
function reproducirAlarmaAudio() {
    // Intenta reproducir el elemento de audio
    if (elementos.audioAlarma) {
        elementos.audioAlarma.play().catch(() => {
            console.log('No se pudo reproducir audio');
        });
    }
    
    // Simular con alert
    alert('⏰ ¡LA ALARMA HA SONADO! Hora: ' + estado.horaAlarma);
}

/**
 * Establece la alarma con la hora seleccionada en el input
 * Valida que la hora sea futura
 */
function establecerAlarma() {
    const horaSeleccionada = elementos.horaAlarmaInput.value;
    
    // Validar que se haya seleccionado una hora
    if (!horaSeleccionada) {
        alert('Por favor, selecciona una hora');
        return;
    }
    
    // Validar que la hora sea futura
    if (!esHoraFutura(horaSeleccionada)) {
        alert('Por favor, selecciona una hora futura');
        return;
    }
    
    // Guardar hora de alarma y activar
    estado.horaAlarma = horaSeleccionada;
    estado.alarmaActiva = true;
    estado.alarmaSonada = false; // Reiniciar bandera de alarma sonada
    
    // Actualizar UI
    actualizarUI();
    
    console.log(`✅ Alarma establecida para las ${horaSeleccionada}`);
}

/**
 * Cancela la alarma activa
 */
function cancelarAlarma() {
    // Desactivar alarma
    estado.alarmaActiva = false;
    estado.alarmaSonada = false;
    estado.horaAlarma = null;
    
    // Quitar animación de parpadeo si está activa
    elementos.reloj.classList.remove('alarma-sonando');
    
    // Ocultar notificación si está visible
    elementos.notificacion.classList.add('oculto');
    
    // Actualizar UI
    actualizarUI();
    
    console.log('❌ Alarma cancelada');
}

/**
 * Alterna entre modo 24h y 12h
 */
function alternarModo24h() {
    estado.modo24h = !estado.modo24h;
    
    // Actualizar texto del botón
    elementos.btnModo.textContent = estado.modo24h ? '24h' : '12h';
    
    console.log(`Modo: ${estado.modo24h ? '24 horas' : '12 horas'}`);
}

/**
 * Actualiza la interfaz: habilita/deshabilita botones e inputs
 */
function actualizarUI() {
    if (estado.alarmaActiva) {
        // Alarma activa
        elementos.btnEstablecerAlarma.disabled = true;
        elementos.btnCancelarAlarma.disabled = false;
        elementos.horaAlarmaInput.disabled = true;
        
        // Mostrar indicador
        elementos.indicadorAlarma.classList.remove('oculto');
        elementos.textoAlarma.textContent = `⏰ Alarma: ${estado.horaAlarma}`;
    } else {
        // Alarma no activa
        elementos.btnEstablecerAlarma.disabled = false;
        elementos.btnCancelarAlarma.disabled = true;
        elementos.horaAlarmaInput.disabled = false;
        
        // Ocultar indicador
        elementos.indicadorAlarma.classList.add('oculto');
    }
}

/**
 * Oculta la notificación de alarma cuando el usuario hace clic en Aceptar
 */
function dismissNotificacion() {
    elementos.notificacion.classList.add('oculto');
    elementos.reloj.classList.remove('alarma-sonando');
}

// =========== EVENT LISTENERS - ESCUCHADORES DE EVENTOS ===========

// Botón "Establecer Alarma"
elementos.btnEstablecerAlarma.addEventListener('click', establecerAlarma);

// Botón "Cancelar Alarma"
elementos.btnCancelarAlarma.addEventListener('click', cancelarAlarma);

// Botón "Aceptar" en la notificación
elementos.btnDismiss.addEventListener('click', dismissNotificacion);

// Botón "24h/12h"
elementos.btnModo.addEventListener('click', alternarModo24h);

// Permitir establecer alarma presionando Enter en el input
elementos.horaAlarmaInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        establecerAlarma();
    }
});

// =========== INICIALIZACIÓN ===========

// Iniciar actualización del reloj inmediatamente
actualizarReloj();

// Actualizar reloj cada segundo (1000 ms)
// setInterval ejecuta una función repetidamente cada N milisegundos
estado.intervaloReloj = setInterval(actualizarReloj, 1000);

// Actualizar UI inicial
actualizarUI();

console.log('✅ Reloj digital con alarma iniciado');
console.log('📋 Estado inicial:', estado);
