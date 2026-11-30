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
- Shows `Error` for invalid input, for example `5+*` or division by zero
- Dark theme with round, soft-shadow buttons

## How it works
- `index.html` has the display and the button grid.
- `script.js` adds a click listener to each button and builds the expression as a string.
- When you press `=`, a small parser in `script.js` reads the numbers and operators and calculates the result. It does not use `eval()`, so only numbers and the five operators are accepted.

## Project structure
```
.
├── index.html     # Layout of the display and buttons
├── style.css      # Styles
├── script.js      # Button handling and expression evaluator
├── images/
│   └── screenshot.png
├── LICENSE
└── README.md
```

## Run locally
```
git clone https://github.com/anuragduttaind/calculator.git
cd calculator
open index.html   # or double-click index.html
```

## Tech stack
HTML, CSS, JavaScript

## Acknowledgment
The design follows a calculator tutorial by Code Traversal.
