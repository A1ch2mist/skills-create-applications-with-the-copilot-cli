/**
 * Calculator module
 * Supported operations:
 *  - add (+): sum numbers
 *  - subtract (-): subtract numbers left-to-right
 *  - multiply (*): multiply numbers
 *  - divide (/): divide numbers left-to-right (throws on division by zero)
 */

function toNumber(n) {
  const v = Number(n);
  if (Number.isNaN(v)) throw new Error(`Invalid number: ${n}`);
  return v;
}

const add = (nums) => nums.map(toNumber).reduce((a, b) => a + b, 0);

const subtract = (nums) => {
  const ns = nums.map(toNumber);
  if (ns.length === 0) return 0;
  return ns.slice(1).reduce((a, b) => a - b, ns[0]);
};

const multiply = (nums) => nums.map(toNumber).reduce((a, b) => a * b, 1);

const divide = (nums) => {
  const ns = nums.map(toNumber);
  if (ns.length === 0) throw new Error('divide requires at least one operand');
  return ns.slice(1).reduce((a, b) => {
    if (b === 0) throw new Error('Division by zero');
    return a / b;
  }, ns[0]);
};

module.exports = { add, subtract, multiply, divide };
