export const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
export function caesarCipherFunc(str, shift) {
  let shifted = '';
  const alphabetIndex = 50;
  const punc = [',', '!', '.', ':', ';', ' '];

  str.split('').forEach((element) => {
    const index = alphabet.indexOf(element);
    const shiftedIndex = index + shift;

    if (punc.includes(element)) {
      shifted += element;
    } else {
      if (index < 26) {
        shifted += alphabet[shiftedIndex].toLowerCase();
      } else {
        if (alphabet[shiftedIndex] === undefined) {
          const remain = alphabetIndex - index;
          const newIndex = shift - remain - 2;
          shifted += alphabet[newIndex].toUpperCase();
        } else {
          shifted += alphabet[shiftedIndex];
        }
      }
    }
  });

  return shifted;
}
