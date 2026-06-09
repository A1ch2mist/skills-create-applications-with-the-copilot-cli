#! /usr/bin/env node
/**
 * CLI for calculator (supports add, subtract, multiply, divide)
 *
 * Usage:
 *  node src/cli.js <operation> <num1> <num2> [num3 ...]
 * Examples:
 *  node src/cli.js add 1 2 3
 *  node src/cli.js / 10 2
 */

const calc = require('./calculator');

const ops = {
  add: 'add', '+': 'add',
  subtract: 'subtract', '-': 'subtract', 'sub': 'subtract',
  multiply: 'multiply', '*': 'multiply', 'x': 'multiply', 'mul': 'multiply',
  divide: 'divide', '/': 'divide', 'div': 'divide'
};

function printHelp() {
  console.log('Usage: node src/cli.js <operation> <num1> <num2> [num3 ...]');
  console.log('Operations: add (+), subtract (-), multiply (*), divide (/).');
}

const [, , opRaw, ...args] = process.argv;
if (!opRaw) { printHelp(); process.exit(1); }
const op = ops[opRaw.toLowerCase()];
if (!op) { console.error(`Unknown operation: ${opRaw}`); printHelp(); process.exit(1); }
if (args.length < 2 && (op === 'subtract' || op === 'divide')) {
  console.error('At least two numeric operands are required for this operation.');
  process.exit(1);
}
if (args.length === 0) {
  console.error('Please provide at least one numeric operand.');
  process.exit(1);
}

try {
  let result;
  switch (op) {
    case 'add':
      result = calc.add(args);
      break;
    case 'subtract':
      result = calc.subtract(args);
      break;
    case 'multiply':
      result = calc.multiply(args);
      break;
    case 'divide':
      result = calc.divide(args);
      break;
    default:
      throw new Error('Unsupported operation');
  }
  console.log(result);
} catch (err) {
  console.error('Error:', err.message);
  process.exit(1);
}
