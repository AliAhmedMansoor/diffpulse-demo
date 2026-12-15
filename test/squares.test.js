const test = require('node:test');
const assert = require('node:assert');
const { loadSquares } = require('../src/squares');

test('loads the squares table', () => assert.strictEqual(loadSquares()[9], 100));
