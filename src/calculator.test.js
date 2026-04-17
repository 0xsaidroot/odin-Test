import { calculatorObj } from './calculator.js';
const calculator = calculatorObj;

test('Calculator should add two numbers', () => {
  expect(calculator.add(1, 2)).toEqual(3);
});
test('Calculator should multiply two numbers', () => {
  expect(calculator.multiply(3, 4)).toEqual(12);
});
test('Calculator should subtract two numbers', () => {
  expect(calculator.subtract(4, 3)).toEqual(1);
});
test('Calculator should divide two numbers', () => {
  expect(calculator.divide(8, 2)).toEqual(4);
});
test('Calculator should should handle zero Divisibility ', () => {
  expect(calculator.divide(5, 0)).toEqual(0);
});
