const calc = require('../calculator');

describe('Calculator basic operations', () => {
  test('addition: 1 + 2 + 3 = 6', () => {
    expect(calc.add(['1', '2', '3'])).toBe(6);
  });

  test('subtraction: 10 - 4 = 6', () => {
    expect(calc.subtract(['10', '4'])).toBe(6);
  });

  test('multiplication: 3 * 5 = 15', () => {
    expect(calc.multiply(['3', '5'])).toBe(15);
  });

  test('division: 20 / 4 = 5', () => {
    expect(calc.divide(['20', '4'])).toBe(5);
  });

  test('chained division: 100 / 2 / 5 = 10', () => {
    expect(calc.divide(['100', '2', '5'])).toBe(10);
  });

  test('division by zero throws', () => {
    expect(() => calc.divide(['10', '0'])).toThrow(/Division by zero/);
  });

  test('invalid number input throws', () => {
    expect(() => calc.add(['a', '1'])).toThrow(/Invalid number/);
  });

  test('subtract with single operand returns that operand', () => {
    expect(calc.subtract(['42'])).toBe(42);
  });

  test('multiply with single operand returns that operand', () => {
    expect(calc.multiply(['7'])).toBe(7);
  });
});
