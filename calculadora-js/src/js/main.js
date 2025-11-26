const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');
let currentInput = '';
let operator = '';
let firstOperand = null;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === 'C') {
            clear();
        } else if (value === '=') {
            calculate();
        } else {
            handleInput(value);
        }
    });
});

function handleInput(value) {
    if (['+', '-', '*', '/'].includes(value)) {
        if (currentInput) {
            firstOperand = parseFloat(currentInput);
            operator = value;
            currentInput = '';
        }
    } else {
        currentInput += value;
    }
    updateDisplay();
}

function calculate() {
    if (firstOperand !== null && operator && currentInput) {
        const secondOperand = parseFloat(currentInput);
        let result;

        switch (operator) {
            case '+':
                result = firstOperand + secondOperand;
                break;
            case '-':
                result = firstOperand - secondOperand;
                break;
            case '*':
                result = firstOperand * secondOperand;
                break;
            case '/':
                result = firstOperand / secondOperand;
                break;
        }

        currentInput = result.toString();
        operator = '';
        firstOperand = null;
        updateDisplay();
    }
}

function clear() {
    currentInput = '';
    operator = '';
    firstOperand = null;
    updateDisplay();
}

function updateDisplay() {
    display.textContent = currentInput || '0';
}

// Keyboard input handling
document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (!isNaN(key) || ['+', '-', '*', '/'].includes(key) || key === 'Enter' || key === 'Backspace'] ) {
        if (key === 'Enter') {
            calculate();
        } else if (key === 'Backspace') {
            currentInput = currentInput.slice(0, -1);
        } else {
            handleInput(key);
        }
    }
});