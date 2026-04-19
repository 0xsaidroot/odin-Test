import { analyzeArrayFunc } from './analyzeArray';

const analyzeArray = analyzeArrayFunc;

test.skip('analyzeArray Exists and return Object', () => {
  expect(analyzeArray([1, 2, 3])).toEqual({});
});
test.skip('analyzeArray returns average', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({ average: 4 });
});
test.skip('analyzeArray returns min', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({ min: 1 });
});
test.skip('analyzeArray returns max', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({ max: 8 });
});
test.skip('analyzeArray returns length', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({ length: 6 });
});
test('analyzeArray returns array', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
