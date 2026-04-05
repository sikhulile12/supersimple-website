let display = document.getElementById('display');
let mode = 'deg'; // default to degrees

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function toFraction(value, tolerance = 1e-10) {
    // Known fractions for trigonometric functions
    const knownFractions = {
        0: '0',
        0.5: '1/2',
        0.8660254037844386: '√3/2',
        1: '1',
        1.414213562373095: '√2',
        0.7071067811865476: '√2/2',
        0.5773502691896257: '1/√3',
        0.7853981633974483: 'π/4',
        0.5235987755982988: 'π/6',
        1.0471975511965976: 'π/3',
        1.5707963267948966: 'π/2',
        3.141592653589793: 'π',
        2.718281828459045: 'e'
    };

    for (let key in knownFractions) {
        if (Math.abs(value - parseFloat(key)) < tolerance) {
            return knownFractions[key];
        }
    }

    // If not a known fraction, return the decimal
    return value.toString();
}

function calculate() {
    try {
        let expression = display.value;
        // Replace trig functions to handle degrees/radians
        expression = expression.replace(/Math\.sin\(/g, mode === 'deg' ? 'Math.sin((Math.PI/180)*' : 'Math.sin(');
        expression = expression.replace(/Math\.cos\(/g, mode === 'deg' ? 'Math.cos((Math.PI/180)*' : 'Math.cos(');
        expression = expression.replace(/Math\.tan\(/g, mode === 'deg' ? 'Math.tan((Math.PI/180)*' : 'Math.tan(');
        // Close the parentheses
        expression = expression.replace(/\(/g, '(').replace(/\)/g, ')');
        let result = eval(expression);
        display.value = toFraction(result);
    } catch (error) {
        display.value = 'Error';
    }
}

// Handle mode change
document.querySelectorAll('input[name="mode"]').forEach(radio => {
    radio.addEventListener('change', function() {
        mode = this.value;
    });
});