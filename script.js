const input = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

let expression = "";

function updateDisplay(value = expression) {
    input.value = value;
}

function calculate() {
    try {
        if (!expression.trim()) return;

        // Allow only calculator characters
        if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        // Safe arithmetic parser
        const tokens = expression.match(/\d*\.?\d+|[+\-*/()]|./g);
        if (!tokens) throw new Error("Invalid expression");

        let position = 0;

        function parseExpression() {
            let value = parseTerm();

            while (tokens[position] === "+" || tokens[position] === "-") {
                const operator = tokens[position++];
                const next = parseTerm();
                value = operator === "+" ? value + next : value - next;
            }
            return value;
        }

        function parseTerm() {
            let value = parseFactor();

            while (tokens[position] === "*" || tokens[position] === "/") {
                const operator = tokens[position++];
                const next = parseFactor();

                if (operator === "/" && next === 0) {
                    throw new Error("Cannot divide by zero");
                }

                value = operator === "*" ? value * next : value / next;
            }
            return value;
        }

        function parseFactor() {
            if (tokens[position] === "+") {
                position++;
                return parseFactor();
            }

            if (tokens[position] === "-") {
                position++;
                return -parseFactor();
            }

            if (tokens[position] === "(") {
                position++;
                const value = parseExpression();

                if (tokens[position++] !== ")") {
                    throw new Error("Invalid brackets");
                }
                return value;
            }

            const token = tokens[position++];

            if (!token || !/^\d*\.?\d+$/.test(token)) {
                throw new Error("Invalid number");
            }

            return Number(token);
        }

        const result = parseExpression();

        if (position !== tokens.length || !Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        expression = String(Number(result.toPrecision(12)));
        updateDisplay();

    } catch (error) {
        updateDisplay("Error");
        expression = "";
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent.trim();

        if (value === "AC") {
            expression = "";
            updateDisplay();
        }
        else if (value === "CE") {
            expression = "";
            updateDisplay();
        }
        else if (value === "Del") {
            expression = expression.slice(0, -1);
            updateDisplay();
        }
        else if (value === "=") {
            calculate();
        }
        else if (value === "x^2") {
            if (expression) {
                const number = Number(expression);
                expression = String(number ** 2);
                updateDisplay();
            }
        }
        else if (value === "√") {
            if (expression) {
                const number = Number(expression);
                if (number < 0) {
                    updateDisplay("Error");
                    expression = "";
                } else {
                    expression = String(Math.sqrt(number));
                    updateDisplay();
                }
            }
        }
        else if (value === "1/x") {
            if (expression) {
                const number = Number(expression);
                if (number === 0) {
                    updateDisplay("Error");
                    expression = "";
                } else {
                    expression = String(1 / number);
                    updateDisplay();
                }
            }
        }
        else {
            if (/^[0-9.+\-*/()]$/.test(value)) {
                expression += value;
                updateDisplay();
            }
        }
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    if (/^[0-9.+\-*/()]$/.test(event.key)) {
        expression += event.key;
        updateDisplay();
    }
    else if (event.key === "Enter" || event.key === "=") {
        calculate();
    }
    else if (event.key === "Backspace") {
        expression = expression.slice(0, -1);
        updateDisplay();
    }
    else if (event.key === "Escape") {
        expression = "";
        updateDisplay();
    }
});
