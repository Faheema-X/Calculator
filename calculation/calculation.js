// Calculator functionality

const display = document.getElementById("display");

let currentExpression = "";

// Add numbers and operators to the display
function appendValue(value) {

    if (display.textContent === "0" && !isNaN(value)) {
        currentExpression = value;
    } else {
        currentExpression += value;
    }

    display.textContent = currentExpression;
}


// Clear the calculator
function clearDisplay() {

    currentExpression = "";

    display.textContent = "0";
}


// Delete the last character
function deleteLast() {

    currentExpression = currentExpression.slice(0, -1);

    if (currentExpression === "") {
        display.textContent = "0";
    } else {
        display.textContent = currentExpression;
    }
}


// Perform calculation
function calculate() {

    if (currentExpression === "") {
        return;
    }

    try {

        const expression = currentExpression;

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        display.textContent = result;

        // Add calculation to history
        addToHistory(expression, result);

        currentExpression = String(result);

    } catch (error) {

        display.textContent = "Error";

        currentExpression = "";
    }
}