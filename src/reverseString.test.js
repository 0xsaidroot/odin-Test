import { reverseStringFunc } from './reverseString.js';
const reverseString = reverseStringFunc;
const str = 'reverse';

test('It should reverse to esrever', () => {
  expect(reverseString(str)).toEqual('esrever');
});
test.skip('It should return the delimetered str array', () => {
  let arr = ['r', 'e', 'v', 'e', 'r', 's', 'e'];
  expect(reverseString(str)).toEqual(arr);
});
test.skip('It shoule return the reverserd array', () => {
  let arr = ['e', 's', 'r', 'e', 'v', 'e', 'r'];
  expect(reverseString(str)).toEqual(arr);
});
