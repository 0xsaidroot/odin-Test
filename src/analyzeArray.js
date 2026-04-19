export function analyzeArrayFunc(...arr) {
const minMaxNumb = minMax(...arr);
  return {
    average: arrayAverage(...arr),
    min: minMaxNumb[0],
    max: minMaxNumb[1],
    length: arrayLength(...arr),
  };
}
function arrayAverage(arr) {
  let sum = arr.reduce((sum, current) => sum + current);
  let length = arr.length;
  return sum / length;
}
function minMax(arr){
    let sortedArray = arr.sort((a,b)=> a-b);
    let Maximum = sortedArray[sortedArray.length - 1];
    let Minimum = sortedArray[0];
    return [Minimum,Maximum];
}
function arrayLength(arr){
    return arr.length;
}