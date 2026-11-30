let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";

// Split the expression into numbers and operators.
// Returns null if the expression has an invalid character or number.
function tokenize(expr) {
    let tokens = [];
    let i = 0;
    while (i < expr.length) {
        let ch = expr[i];
        if ('+-*/%'.includes(ch)) {
            tokens.push(ch);
            i++;
        } else if ((ch >= '0' && ch <= '9') || ch == '.') {
            let start = i;
            while (i < expr.length && ((expr[i] >= '0' && expr[i] <= '9') || expr[i] == '.')) {
                i++;
            }
            let text = expr.substring(start, i);
            if (!/^(\d+\.?\d*|\.\d+)$/.test(text)) {
                return null;
            }
            tokens.push(parseFloat(text));
        } else {
            return null;
        }
    }
    return tokens;
}

// Evaluate the expression with normal operator precedence:
// * / % before + -, left to right. A leading + or - sign is allowed.
// Returns null if the expression is not valid.
function evaluate(expr) {
    let tokens = tokenize(expr);
    if (tokens == null || tokens.length == 0) {
        return null;
    }
    let pos = 0;

    function readNumber() {
        let sign = 1;
        while (tokens[pos] == '+' || tokens[pos] == '-') {
            if (tokens[pos] == '-') {
                sign = -sign;
            }
            pos++;
        }
        if (typeof tokens[pos] != 'number') {
            return null;
        }
        return sign * tokens[pos++];
    }

    function readTerm() {
        let value = readNumber();
        while (value != null && (tokens[pos] == '*' || tokens[pos] == '/' || tokens[pos] == '%')) {
            let op = tokens[pos++];
            let right = readNumber();
            if (right == null) {
                return null;
            }
            if (op == '*') value = value * right;
            else if (op == '/') value = value / right;
            else value = value % right;
        }
        return value;
    }

    let value = readTerm();
    while (value != null && (tokens[pos] == '+' || tokens[pos] == '-')) {
        let op = tokens[pos++];
        let right = readTerm();
        if (right == null) {
            return null;
        }
        value = op == '+' ? value + right : value - right;
    }
    if (value == null || pos != tokens.length || !isFinite(value)) {
        return null;
    }
    // Round to hide floating point noise such as 0.1 + 0.2 = 0.30000000000000004
    return parseFloat(value.toPrecision(12));
}

let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            let result = evaluate(string);
            if (result == null) {
                string = "";
                input.value = "Error";
            } else {
                string = String(result);
                input.value = string;
            }
        }
        else if (e.target.innerHTML == 'AC') {
            string = "";
            input.value = string;
        }
        else if (e.target.innerHTML == 'DEL') {
            string = string.substring(0, string.length - 1);
            input.value = string;
        }
        else {
            string += e.target.innerHTML;
            input.value = string;
        }
    })
})
