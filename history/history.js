const historyContainer = document.getElementById("history");

let calculationHistory = [];

function addToHistory(expression, result) {

    calculationHistory.push({
        expression: expression,
        result: result
    });

    displayHistory();
}

function displayHistory() {

    historyContainer.innerHTML = "";

    if (calculationHistory.length === 0) {
        historyContainer.innerHTML = "<p>No calculations yet.</p>";
        return;
    }

    calculationHistory.forEach(function (item) {

        const historyItem = document.createElement("p");

        historyItem.textContent =
            item.expression + " = " + item.result;

        historyContainer.appendChild(historyItem);
    });
}