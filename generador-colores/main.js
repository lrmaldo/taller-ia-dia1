/**
 * Generador de Colores Aleatorios
 * Este script gestiona la generación de colores hexadecimales aleatorios
 * y proporciona funcionalidad para copiar el código al portapapeles
 */

// ==================== ELEMENTOS DEL DOM ====================

const colorDisplay = document.getElementById('colorDisplay');
const colorCode = document.getElementById('colorCode');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const copyMessage = document.getElementById('copyMessage');

// ==================== VARIABLES GLOBALES ====================

let currentColor = '#FFFFFF';

// ==================== FUNCIONES PRINCIPALES ====================

/**
 * Genera un color hexadecimal aleatorio en formato #RRGGBB
 * @returns {string} - Color en formato hexadecimal (ej: #A3C2F1)
 */
function generateRandomColor() {
    // Genera 3 números aleatorios entre 0 y 255 (componentes RGB)
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);

    // Convierte cada componente a hexadecimal y rellena con cero si es necesario
    const hexRed = red.toString(16).padStart(2, '0').toUpperCase();
    const hexGreen = green.toString(16).padStart(2, '0').toUpperCase();
    const hexBlue = blue.toString(16).padStart(2, '0').toUpperCase();

    // Retorna el color completo en formato hexadecimal
    return `#${hexRed}${hexGreen}${hexBlue}`;
}

/**
 * Actualiza el color del display y el texto del código hexadecimal
 * @param {string} color - Color en formato hexadecimal
 */
function updateColorDisplay(color) {
    // Guarda el color actual como variable global
    currentColor = color;

    // Cambia el color de fondo del div
    colorDisplay.style.backgroundColor = color;

    // Actualiza el texto con el código hexadecimal
    colorCode.textContent = color;

    // Limpia cualquier mensaje de copia anterior
    clearCopyMessage();
}

/**
 * Genera un nuevo color aleatorio y actualiza la interfaz
 * Se ejecuta cuando el usuario hace clic en "Generar Color"
 */
function generateNewColor() {
    const newColor = generateRandomColor();
    updateColorDisplay(newColor);
}

/**
 * Copia el código hexadecimal actual al portapapeles
 * Muestra un mensaje visual de confirmación
 */
function copyColorToClipboard() {
    // Utiliza la API Clipboard para copiar el texto
    navigator.clipboard.writeText(currentColor).then(() => {
        // Si la copia es exitosa, muestra un mensaje de confirmación
        showCopyMessage('✓ ¡Copiado al portapapeles!');
    }).catch(err => {
        // Si hay error, muestra un mensaje alternativo
        console.error('Error al copiar:', err);
        showCopyMessage('✗ Error al copiar');
    });
}

/**
 * Muestra un mensaje de confirmación visual en la pantalla
 * @param {string} message - Mensaje a mostrar
 */
function showCopyMessage(message) {
    // Establece el texto del mensaje
    copyMessage.textContent = message;

    // Añade la clase 'show' para hacer visible el mensaje
    copyMessage.classList.add('show');

    // Elimina el mensaje después de 2 segundos
    setTimeout(clearCopyMessage, 2000);
}

/**
 * Limpia el mensaje de confirmación visual
 */
function clearCopyMessage() {
    // Elimina la clase 'show' para ocultar el mensaje
    copyMessage.classList.remove('show');

    // Limpia el contenido del mensaje
    copyMessage.textContent = '';
}

// ==================== EVENT LISTENERS ====================

// Evento al hacer clic en el botón "Generar Color"
generateBtn.addEventListener('click', generateNewColor);

// Evento al hacer clic en el botón "Copiar Código"
copyBtn.addEventListener('click', copyColorToClipboard);

// Permite generar color presionando la tecla Enter
document.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        generateNewColor();
    }
});

// ==================== INICIALIZACIÓN ====================

// Genera un color aleatorio al cargar la página
window.addEventListener('load', () => {
    generateNewColor();
});
