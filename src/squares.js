const fs = require('node:fs');
const path = require('node:path');

function loadSquares() {
  const text = fs.readFileSync(path.join(__dirname, '../data/squares.csv'), 'utf8');
  return text.trim().split('\n').slice(1).map((line) => Number(line.split(',')[1]));
}

module.exports = { loadSquares };
