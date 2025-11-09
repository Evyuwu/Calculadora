const calculator = {
    displayValue: '0',
    firstOperand: null,
    waitingForSecondOperand: false,
    operator: null,
};

const display = document.getElementById('display');
const keys = document.querySelector('.keys');

function initCalculator() {
    updateDisplay();
    keys.addEventListener('click', (event) => {
        const { target } = event;
        if (!target.matches('button')) return;

        if (target.dataset.action === 'operator') {
            handleOperator(target.value);
        } else if (target.dataset.action === 'decimal') {
            inputDecimal();
        } else if (target.dataset.action === 'clear') {
            resetCalculator();
        } else if (target.dataset.action === 'calculate') {
            performCalculation();
        } else {
            inputNumber(target.value);
        }

        updateDisplay();
    });
}

function updateDisplay() {
    display.textContent = calculator.displayValue;
}

function inputNumber(number) {
    const { displayValue, waitingForSecondOperand } = calculator;

    if (waitingForSecondOperand) {
        calculator.displayValue = number;
        calculator.waitingForSecondOperand = false;
    } else {
        calculator.displayValue = displayValue === '0' ? number : displayValue + number;
    }
}

function inputDecimal() {
    const { displayValue, waitingForSecondOperand } = calculator;

    if (waitingForSecondOperand) {
        calculator.displayValue = '0.';
        calculator.waitingForSecondOperand = false;
        return;
    }

    if (!displayValue.includes('.')) {
        calculator.displayValue += '.';
    }
}

function handleOperator(nextOperator) {
    const { firstOperand, displayValue, operator } = calculator;
    const inputValue = parseFloat(displayValue);

    if (operator && calculator.waitingForSecondOperand) {
        calculator.operator = nextOperator;
        return;
    }

    if (firstOperand === null) {
        calculator.firstOperand = inputValue;
    } else if (operator) {
        const result = calculate(firstOperand, inputValue, operator);
        calculator.displayValue = `${parseFloat(result.toFixed(7))}`;
        calculator.firstOperand = result;
    }

    calculator.waitingForSecondOperand = true;
    calculator.operator = nextOperator;
}

function performCalculation() {
    const { firstOperand, displayValue, operator } = calculator;
    const inputValue = parseFloat(displayValue);

    if (operator === null || firstOperand === null) return;

    const result = calculate(firstOperand, inputValue, operator);
    calculator.displayValue = `${parseFloat(result.toFixed(7))}`;
    calculator.firstOperand = null;
    calculator.waitingForSecondOperand = false;
    calculator.operator = null;
}

function calculate(firstOperand, secondOperand, operator) {
    switch (operator) {
        case '+': return firstOperand + secondOperand;
        case '-': return firstOperand - secondOperand;
        case '*': return firstOperand * secondOperand;
        case '/':
            if (secondOperand === 0) {
                alert('Error: No se puede dividir por cero');
                resetCalculator();
                return 0;
            }
            return firstOperand / secondOperand;
        default: return secondOperand;
    }
}

function resetCalculator() {
    calculator.displayValue = '0';
    calculator.firstOperand = null;
    calculator.waitingForSecondOperand = false;
    calculator.operator = null;
}

document.addEventListener('DOMContentLoaded', initCalculator);
