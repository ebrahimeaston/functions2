// TODO: Create a function called ‘multiply’ that will take in 3 parameters and multiply all 3 numbers together.
// Note: The arguments passed must NOT be the same number.
function multiply(a, b, c) {
  if (a === b || b === c || a === c) {
    return "Error: Arguments must not be the same number.";
  }
  return a * b * c;
}

// TODO: Create a function expression called ‘convertToSeconds’ that takes in a number of minutes as an argument and returns the amount in seconds.
const convertToSeconds = function(minutes) {
  return minutes * 60;
};

// TODO: Create a function called fahrenheitToCelsius that takes the temperature as a parameter and returns the equivalent temperature in Celsius.
function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * (5 / 9);
}

// TODO: Create a function that takes a string as a parameter and returns the reverse of the string.
function reverseString(str) {
  return str.split("").reverse().join("");
}

// TODO: Create a function that takes in a string and returns the number of vowels in the sentence.
function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

// TODO: Create a “isPrime” function that takes a number as a parameter and returns true if the number is prime, and false otherwise.
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}


console.log(multiply(2, 3, 4));            
console.log(convertToSeconds(5));          
console.log(fahrenheitToCelsius(100));     
console.log(reverseString("Javascript"));  
console.log(countVowels("Javascript"));   
console.log(isPrime(2));                   
console.log(isPrime(4));                   
console.log(isPrime(17));                  
console.log(isPrime(20));