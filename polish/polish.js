// Keyboard support for calculator

document.addEventListener("keydown", function (event) {

    const key = event.key;

    // Number and operator keys
    if (
        !isNaN(key) ||
        key === "." ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "%"
    ) {
        appendValue(key);
    }

    // Enter key = Calculate
    else if (key === "Enter") {
        calculate();
    }

    // Escape key = Clear
    else if (key === "Escape") {
        clearDisplay();
    }

    // Backspace key = Delete
    else if (key === "Backspace") {
        deleteLast();
    }
});