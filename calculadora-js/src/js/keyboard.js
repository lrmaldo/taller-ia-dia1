const keyboard = (() => {
    const handleKeyPress = (event) => {
        const key = event.key;

        // Verificar si la tecla es un número o un operador
        if (isNumber(key)) {
            // Lógica para manejar la entrada de números
            console.log(`Número presionado: ${key}`);
            // Aquí puedes agregar la lógica para actualizar la pantalla de la calculadora
        } else if (isOperator(key)) {
            // Lógica para manejar la entrada de operadores
            console.log(`Operador presionado: ${key}`);
            // Aquí puedes agregar la lógica para realizar la operación
        } else if (key === 'Enter') {
            // Lógica para manejar la operación de igual
            console.log('Operación ejecutada');
            // Aquí puedes agregar la lógica para calcular el resultado
        } else if (key === 'Backspace') {
            // Lógica para manejar la eliminación de la entrada
            console.log('Entrada eliminada');
            // Aquí puedes agregar la lógica para eliminar el último carácter
        }
    };

    const isNumber = (key) => {
        return !isNaN(key) && key.trim() !== '';
    };

    const isOperator = (key) => {
        return ['+', '-', '*', '/'].includes(key);
    };

    const init = () => {
        window.addEventListener('keydown', handleKeyPress);
    };

    return {
        init,
    };
})();

export default keyboard;