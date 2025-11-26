// Ejemplo didáctico: función simple que suma dos números
// Comentarios explicativos están en cada línea para principiantes.

// Declaración de la función llamada 'sum' que recibe dos parámetros: a y b.
// Usamos la sintaxis clásica de funciones (no arrow functions ni let/const).
function sum(a, b) {
	// Convertimos el primer parámetro a número usando Number.
	// Esto permite pasar cadenas como "2" y que se conviertan a 2.
	var numA = Number(a);

	// Convertimos el segundo parámetro a número de la misma forma.
	var numB = Number(b);

	// Comprobamos si la conversión produjo un valor no numérico (NaN).
	// isNaN(numA) será true si numA no es un número válido.
	if (isNaN(numA) || isNaN(numB)) {
		// Si alguno de los operandos no es numérico, lanzamos un error.
		// Lanzar un error detiene la ejecución a menos que se capture con try/catch.
		throw new Error('Los argumentos deben ser números o cadenas numéricas.');
	}

	// Realizamos la suma y guardamos el resultado en la variable 'resultado'.
	var resultado = numA + numB;

	// Devolvemos el valor calculado al lugar que llamó a la función.
	return resultado;
}

// Ejemplos de uso de la función 'sum' con comentarios.
// Llamamos a sum con números literales y guardamos el resultado en 'res1'.
var res1 = sum(2, 3);
// Imprimimos el resultado en la consola. Usamos concatenación simple.
console.log('2 + 3 = ' + res1);

// También podemos pasar cadenas que representen números.
var res2 = sum('4', '5');
console.log('"4" + "5" = ' + res2);

// Ejemplo con manejo de error: intentamos sumar un número y una palabra.
try {
	// Esto provocará un error porque 'hola' no se convierte a número válido.
	var res3 = sum(1, 'hola');
	console.log('1 + hola = ' + res3);
} catch (e) {
	// Capturamos el error y mostramos un mensaje explicativo.
	console.log('Error al sumar: ' + e.message);
}

// Fin del ejemplo. Ejecuta `node index.js` para ver las salidas.
