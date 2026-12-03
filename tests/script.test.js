// Unit tests for the expression evaluator. Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const { evaluate, keyToButton } = require('../script.js');

test('adds, subtracts, multiplies and divides', () => {
    assert.strictEqual(evaluate('2+3'), 5);
    assert.strictEqual(evaluate('10-4'), 6);
    assert.strictEqual(evaluate('6*7'), 42);
    assert.strictEqual(evaluate('9/2'), 4.5);
    assert.strictEqual(evaluate('10%4'), 2);
});

test('uses normal operator precedence', () => {
    assert.strictEqual(evaluate('2+3*4'), 14);
    assert.strictEqual(evaluate('20-10/5'), 18);
    assert.strictEqual(evaluate('8/2*4'), 16);
});

test('handles signs and decimals', () => {
    assert.strictEqual(evaluate('-5+2'), -3);
    assert.strictEqual(evaluate('3*-2'), -6);
    assert.strictEqual(evaluate('0.1+0.2'), 0.3);
    assert.strictEqual(evaluate('.5*4'), 2);
});

test('returns null for invalid input', () => {
    assert.strictEqual(evaluate(''), null);
    assert.strictEqual(evaluate('5+*'), null);
    assert.strictEqual(evaluate('5+'), null);
    assert.strictEqual(evaluate('1..2'), null);
    assert.strictEqual(evaluate('2^3'), null);
    assert.strictEqual(evaluate('5/0'), null);
});

test('maps keyboard keys to buttons', () => {
    assert.strictEqual(keyToButton('7'), '7');
    assert.strictEqual(keyToButton('Enter'), '=');
    assert.strictEqual(keyToButton('Backspace'), 'DEL');
    assert.strictEqual(keyToButton('Escape'), 'AC');
    assert.strictEqual(keyToButton('a'), null);
});
