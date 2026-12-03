# Calculator

A simple calculator web app built with plain HTML, CSS, and JavaScript.

<p align="center">
  <img src="images/screenshot.png" alt="Calculator screenshot" width="300">
</p>

## Overview
The calculator does basic arithmetic in the browser. It has no build step and no dependencies. Open `index.html` and it works.

## Features
- Addition, subtraction, multiplication, division, and remainder (`%`)
- Normal operator precedence: `*`, `/`, and `%` come before `+` and `-`
- `AC` clears the display and `DEL` removes the last character
- Keyboard support: digits and operators, `Enter` or `=` to calculate, `Backspace` to delete, `Esc` to clear
- Shows `Error` for invalid input, for example `5+*` or division by zero
- Dark theme with round, soft-shadow buttons

## How it works
- `index.html` has the display and the button grid.
- `script.js` adds a click listener to each button and a keyboard listener, and builds the expression as a string.
- When you press `=`, a small parser in `script.js` reads the numbers and operators and calculates the result. It does not use `eval()`, so only numbers and the five operators are accepted.

## Project structure
```
.
├── index.html     # Layout of the display and buttons
├── style.css      # Styles
├── script.js      # Button and keyboard handling, expression evaluator
├── .github/workflows/test.yml  # Runs the tests on every push
├── tests/
│   └── script.test.js  # Unit tests for the evaluator (Node test runner)
├── images/
│   └── screenshot.png
└── README.md
```

## Run locally
```
git clone https://github.com/anuragduttaind/calculator.git
cd calculator
open index.html   # or double-click index.html
```

Run the unit tests (Node.js 18 or later, no packages needed):
```
node --test
```

## Tech stack
HTML, CSS, JavaScript

## Acknowledgment
The design follows a calculator tutorial by Code Traversal.
