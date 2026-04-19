import { caesarCipherFunc } from './caesarCipher.js';

const caesarCipher = caesarCipherFunc;

test('caesarCipher shifts a  to d', () => {
  expect(caesarCipher('a', 3)).toEqual('d');
});
test('caesarCipher shifts  abc to def', () => {
  expect(caesarCipher('abc', 3)).toEqual('def');
});
test('caesarCipher shifts x to a', () => {
  expect(caesarCipher('x', 3)).toEqual('a');
});
test('caesarCipher shifts xyz to abc', () => {
  expect(caesarCipher('xyz', 3)).toEqual('abc');
});
test('caesarCipher  A to D', () => {
  expect(caesarCipher('A', 3)).toEqual('D');
});
test('caesarCipher shifts XYZ to ABC', () => {
  expect(caesarCipher('XYZ', 3)).toEqual('ABC');
});
test('caesarCipher shifts HeLLo to KhOOr', () => {
  expect(caesarCipher('HeLLo', 3)).toEqual('KhOOr');
});
test('caesarCipher shifts x,!!,,,,Y,Z,ab to a,!!,,,,B,C,de', () => {
  expect(caesarCipher('x,!!,,,,Y,Z,ab', 3)).toEqual('a,!!,,,,B,C,de');
});
test('caesarCipher shifts x y to a b', () => {
  expect(caesarCipher('x y', 3)).toEqual('a b');
});
test('caesarCipher shifts Hello, World! to Khoor, Zruog!', () => {
  expect(caesarCipher('Hello, World!', 3)).toEqual('Khoor, Zruog!');
});
