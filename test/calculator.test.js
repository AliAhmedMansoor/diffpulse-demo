const test = require('node:test');
const assert = require('node:assert');
const { add, subtract, multiply, divide, percent } = require('../src/calculator');

test('adds two numbers', () => assert.strictEqual(add(2, 3), 5));
test('subtracts two numbers', () => assert.strictEqual(subtract(5, 3), 2));
test('multiplies two numbers', () => assert.strictEqual(multiply(4, 3), 12));
test('divides two numbers', () => assert.strictEqual(divide(8, 2), 4));
test('refuses to divide by zero', () => assert.throws(() => divide(1, 0)));
test('takes a percentage', () => assert.strictEqual(percent(200, 15), 30));
