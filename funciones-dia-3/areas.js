//crea una funcion para calcular el area  de un circulo dado su radio 
/**
 * Calcula el área de un círculo dado su radio.
 * 
 * La función utiliza la fórmula matemática: A = π * r²
 * donde π (PI) es la constante matemática y r es el radio del círculo.
 * 
 * @param {number} radio - El radio del círculo. Debe ser un número positivo.
 * @returns {number} El área del círculo calculada en unidades cuadradas.
 * 
 * @example
 * // Calcular el área de un círculo con radio 5
 * const area = areaCirculo(5);
 * // Retorna: 78.53981633974483
 */
function areaCirculo(radio) {
    return Math.PI * Math.pow(radio, 2);
}
//Crea una fucnion para calcular el area de un rectangulo dado su base y altura
/**
 * Calcula el área de un rectángulo.
 *
 * @param {number} base - La longitud de la base del rectángulo.
 * @param {number} altura - La altura del rectángulo.
 * @returns {number} El área del rectángulo calculada como base * altura.
 */
function areaRectangulo(base, altura) {
    return base * altura;
}
//vamos a calcular el volumen de un cilindro 
//El volumen es Area de la base (circulo) * altura
/**
 * Calcula el volumen de un cilindro dado su radio y altura.
 *
 * El volumen se calcula multiplicando el área de la base circular 
 * (calculada mediante la función `areaCirculo`) por la altura del cilindro.
 *
 * @param {number} radio - El radio de la base del cilindro.
 * @param {number} altura - La altura del cilindro.
 * @returns {number} El volumen del cilindro.
 *
 * @example
 * // Devuelve 62.83185307179586 para un cilindro con radio 3 y altura 7
 * const volumen = volumenCilindro(3, 7);
 */
function volumenCilindro(radio, altura) {
    const areaBase = areaCirculo(radio);
    return areaBase * altura;
}

//Crea una funcion para calcular una derivada simple de un funcion polinomial de la forma ax^n
/**
 * Calcula la derivada de un término polinomial de la forma ax^n.
 * Aplica la regla de potencia: d/dx(ax^n) = (a*n)x^(n-1)
 * 
 * @param {number} a - El coeficiente del término polinomial
 * @param {number} n - El exponente del término polinomial
 * @returns {{coeficiente: number, exponente: number}} Un objeto con el coeficiente y exponente resultantes de la derivada
 * 
 * @example
 * // Derivada de 3x^2 = 6x^1
 * derivadaPolinomio(3, 2);
 * // Retorna: { coeficiente: 6, exponente: 1 }
 * 
 * @example
 * // Derivada de 5x^3 = 15x^2
 * derivadaPolinomio(5, 3);
 * // Retorna: { coeficiente: 15, exponente: 2 }
 */
function derivadaPolinomio(a, n) {
    // La derivada de ax^n es (a*n)x^(n-1)
    const nuevoCoeficiente = a * n;
    const nuevoExponente = n - 1;
    return { coeficiente: nuevoCoeficiente, exponente: nuevoExponente };
}
//crea una funcion para calcular una integral simple de un funcion polinomial de la forma ax^n
/**
 * Calcula la integral indefinida de un término polinomial de la forma ax^n.
 * 
 * Aplica la regla de integración de potencias: ∫ax^n dx = (a/(n+1))x^(n+1) + C
 * 
 * @param {number} a - El coeficiente del término polinomial
 * @param {number} n - El exponente del término polinomial (debe ser diferente de -1)
 * @returns {{coeficiente: number, exponente: number}} Un objeto con el nuevo coeficiente y exponente del término integrado
 * 
 * @example
 * // Integrar 3x^2
 * integralPolinomio(3, 2);
 * // Returns: { coeficiente: 1, exponente: 3 }
 * // Resultado: x^3 + C
 * 
 * @example
 * // Integrar 5x^4
 * integralPolinomio(5, 4);
 * // Returns: { coeficiente: 1, exponente: 5 }
 * // Resultado: x^5 + C
 */
function integralPolinomio(a, n) {
    // La integral de ax^n es (a/(n+1))x^(n+1) + C
    const nuevoCoeficiente = a / (n + 1);
    const nuevoExponente = n + 1;
    return { coeficiente: nuevoCoeficiente, exponente: nuevoExponente };
}