//Ejercicio: Detector de Palíndromos
//Objetivo: Crea una logica compleja ensapsulada en una funcion 
//un ejemplo de palíndromo es "anilina" o "reconocer",oso 
//1.  Crea una funcion llamada esPalindromo que reciba un texto y retorne true si es palindromo y false si no lo es
/**
 * Verifica si un texto es un palíndromo (se lee igual de izquierda a derecha que de derecha a izquierda)
 * La función ignora espacios en blanco y diferencias entre mayúsculas y minúsculas
 * 
 * @param {string} texto - El texto a verificar si es palíndromo
 * @returns {boolean} - Retorna true si el texto es un palíndromo, false en caso contrario
 * 
 * @example
 * // Retorna true
 * esPalindromo("anita lava la tina");
 * 
 * @example
 * // Retorna true
 * esPalindromo("Oso");
 * 
 * @example
 * // Retorna false
 * esPalindromo("hola mundo");
 */
function esPalindromo(texto) {
    // Elimina espacios y convierte a minúsculas para una comparación precisa
    const textoLimpio = texto.replace(/\s+/g, '').toLowerCase();
    const longitud = textoLimpio.length;    
    // Compara caracteres desde el inicio y el final hacia el centro
    for (let i = 0; i < longitud / 2; i++) {
        if (textoLimpio[i] !== textoLimpio[longitud - 1 - i]) {
            return false; // No es palíndromo
        }
    }
    return true; // Es palíndromo
}   
