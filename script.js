
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";

function updateDisplay() {
    display.value = expression || "0";
}

function calculateResult() {
    if (!expression) return;

    try {
        // Allow only numbers and arithmetic operators
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            display.value = "Error";
            expression = "";
            return;
        }

        expression = String(Number(result.toFixed(10)));
        updateDisplay();

    } catch {
        display.value = "Error";
        expression = "";
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            expression = "";
            updateDisplay();
            return;
        }

        if (action === "delete") {
            expression = expression.slice(0, -1);
            updateDisplay();
            return;
        }

        if (action === "calculate") {
            calculateResult();
            return;
        }

        if (value !== undefined) {
            expression += value;
            updateDisplay();
        }
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9.+\-*/()]$/.test(key)) {
        expression += key;
        updateDisplay();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculateResult();
    } else if (key === "Backspace") {
        expression = expression.slice(0, -1);
        updateDisplay();
    } else if (key === "Escape") {
        expression = "";
        updateDisplay();
    }
});
