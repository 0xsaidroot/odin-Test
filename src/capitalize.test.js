import { capitalizeFunc } from './capitalize.js';
const capitalize = capitalizeFunc;

test('Should be Capital', () => {
  expect(capitalize('capital')).toEqual('Capital');
});
test('Should be First', () => {
  expect(capitalize('first')).toEqual('First');
});
