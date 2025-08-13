function displayValue(value) {
    const display = document.getElementById('display');
    display.value += value;
}

function clearDisplay() {
    document.getElementById('display').value = "";
}

function calculate() {
    const display = document.getElementById('display');
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Error";
    }
}

// ✅ Add keyboard support
document.addEventListener('keydown', function (event) {
    const key = event.key;
    const display = document.getElementById('display');
    
    if (!isNaN(key) || ['+', '-', '*', '/', '.'].includes(key)) {
        displayValue(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key.toLowerCase() === 'c') {
        clearDisplay();
    } else if (key === 'Backspace') {
        display.value = display.value.slice(0, -1); // delete last character
    }

    // Optional: prevent form submission or page reload
    if (key === 'Enter') {
        event.preventDefault();
    }
});
