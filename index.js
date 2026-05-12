const resultInput = document.getElementById('result');
const operators = '+-*/';

function appendValue(value) {
    if (resultInput.value === 'Error') {
        resultInput.value = '';
    }

    const lastChar = resultInput.value.slice(-1);

    if (operators.includes(value)) {
        if (!resultInput.value && value !== '-') {
            return;
        }

        if (operators.includes(lastChar)) {
            resultInput.value = resultInput.value.slice(0, -1) + value;
            return;
        }
    }

    resultInput.value += value;
}

function calculate() {
    let expression = resultInput.value.trim();
    if (!expression) {
        return;
    }

    expression = expression.replace(/[+\-*/]+$/, '');

    if (!expression || !/^[0-9+\-*/]+$/.test(expression)) {
        resultInput.value = 'Error';
        return;
    }

    try {
        const result = Function(`"use strict"; return (${expression})`)();
        resultInput.value = Number.isFinite(result) ? result : 'Error';
    } catch (error) {
        resultInput.value = 'Error';
    }
}

function clearResult() {
    resultInput.value = '';
}

document.addEventListener('keydown', function (event) {
    const keys = '0123456789+-*/';
    if (keys.includes(event.key)) {
        appendValue(event.key);
        event.preventDefault();
    } else if (event.key === 'Enter' || event.key === '=') {
        calculate();
        event.preventDefault();
    } else if (event.key.toLowerCase() === 'c') {
        clearResult();
        event.preventDefault();
    }
});
