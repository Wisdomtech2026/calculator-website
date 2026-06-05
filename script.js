let display = document.getElementById('display');

function appendNumber(num) {
    // Prevent multiple decimal points
    if (num === '.' && display.value.includes('.')) {
        return;
    }
    display.value += num;
}

function appendOperator(operator) {
    // Prevent operator at the start
    if (display.value === '') {
        return;
    }
    // Prevent multiple operators in a row
    if (['+', '-', '*', '/', '%'].includes(display.value.slice(-1))) {
        return;
    }
    display.value += operator;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        // Evaluate the expression
        let result = eval(display.value);
        // Handle floating point precision
        result = Math.round(result * 100000000) / 100000000;
        display.value = result;
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => {
            display.value = '';
        }, 1500);
    }
}

// Allow keyboard input
document.addEventListener('keydown', (e) => {
    const key = e.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        e.preventDefault();
        appendOperator(key);
    } else if (key === '%') {
        e.preventDefault();
        appendOperator('%');
    } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        e.preventDefault();
        deleteLast();
    } else if (key === 'Escape') {
        e.preventDefault();
        clearDisplay();
    }
});