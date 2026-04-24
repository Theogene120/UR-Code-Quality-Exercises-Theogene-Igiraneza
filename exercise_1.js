
// Improve the following function

/*
function calculateAverage(numbers) {
  var sum = 0;
  var count = 0;
  for (var i = 0; i < numbers.length; i++) {
    sum += numbers[i];
    count++;
  }
  var average = sum / count;
  return average;
}

*/

function calculateAverage(numbers){
    return numbers.reduce((sum, number) => sum + number, 0) / numbers.length
}

