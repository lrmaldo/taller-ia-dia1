// 🖱️ Ejercicio: DOM (Document Object Model)

// 1. Seleccionar elementos
// Pídele a la IA: "¿Cómo selecciono un elemento por su ID en JavaScript?"
// Selecciona el botón 'btnCambiarColor' y la 'miCaja'.

// Selección por ID: usa `document.getElementById('id')`.
const btnCambiarColor = document.getElementById('btnCambiarColor');
const btnCambiarTexto = document.getElementById('btnCambiarTexto');
const miCaja = document.getElementById('miCaja');

// Comprobar en consola que la selección funcionó
console.log({ btnCambiarColor, btnCambiarTexto, miCaja });

// 2. Escuchar eventos (Clicks)
// Pídele a la IA: "¿Cómo hago que pase algo cuando hago click en un botón?"

// Añadir listeners de click para los botones.
if (btnCambiarColor && miCaja) {
	btnCambiarColor.addEventListener('click', () => {
		miCaja.style.backgroundColor = 'red';
		console.log('btnCambiarColor: se cambió el color a rojo');
	});
}

if (btnCambiarTexto && miCaja) {
	btnCambiarTexto.addEventListener('click', () => {
		miCaja.textContent = '¡Hola DOM!';
		console.log('btnCambiarTexto: se cambió el texto a "¡Hola DOM!"');
	});
}

// 3. Modificar elementos
// Cuando den click en 'Cambiar Color', cambia el color de fondo de la caja a rojo.
// Pídele a la IA: "¿Cómo cambio el estilo background-color de un elemento con JS?"


// Reto:
// Haz que el botón 'Cambiar Texto' cambie lo que dice dentro de la caja por "¡Hola DOM!".
