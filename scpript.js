// ============================================================
//              JAVASCRIPT FUNCTIONS ASSIGNMENT
// ============================================================


// ============================================================
// SECTION 1: STRING MANIPULATION FUNCTIONS
// ============================================================

// 1. Reverse a String
//    Think of it like reading the letters backwards from the last to the first.
const reverseString = (str) => {
  return str.split("").reverse().join("");
};

// 2. Count Characters
//    Just like counting beads on a necklace — how many characters are there?
const countCharacters = (str) => {
  return str.length;
};

// 3. Capitalize Words
//    Turns "hello world" → "Hello World"
//    We split the sentence into words, capitalize the first letter of each,
//    then glue them back together.
const capitalizeWords = (sentence) => {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};


// ============================================================
// SECTION 2: ARRAY FUNCTIONS
// ============================================================

// 4. Find Maximum Value
//    Like scanning a list of scores and picking the highest one.
const findMax = (arr) => {
  return Math.max(...arr);
};

// 5. Find Minimum Value
//    Same idea — just picking the lowest one instead.
const findMin = (arr) => {
  return Math.min(...arr);
};

// 6. Sum of Array
//    Adds up every number in the array.
//    reduce() is like a running total: it goes element by element,
//    adding each one to the total so far.
const sumArray = (arr) => {
  return arr.reduce((total, current) => total + current, 0);
};

// 7. Filter Array
//    Keeps only the elements that pass a given condition (a function).
//    Example: filterArray([1,2,3,4,5], n => n > 3) → [4, 5]
const filterArray = (arr, condition) => {
  return arr.filter(condition);
};


// ============================================================
// SECTION 3: MATHEMATICAL FUNCTIONS
// ============================================================

// 8. Factorial
//    factorial(5) = 5 × 4 × 3 × 2 × 1 = 120
//    By definition, factorial(0) = 1.
//    We use recursion: the function calls itself with a smaller number
//    until it reaches 0.
const factorial = (n) => {
  if (n === 0) return 1;
  return n * factorial(n - 1);
};

// 9. Prime Number Check
//    A prime number is only divisible by 1 and itself (e.g. 2, 3, 5, 7, 11...).
//    We check if any number from 2 up to √n divides n evenly.
//    If yes → not prime. If none do → prime!
const isPrime = (n) => {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
};

// 10. Fibonacci Sequence
//     Each number = the sum of the two before it.
//     Sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21 ...
//     We build the list step by step, always adding the last two numbers.
const fibonacci = (terms) => {
  if (terms <= 0) return [];
  if (terms === 1) return [0];

  const sequence = [0, 1];
  for (let i = 2; i < terms; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
};


// ============================================================
// TESTS — Let's see our functions in action!
// ============================================================

console.log("===== STRING MANIPULATION =====");
console.log(reverseString("hello"));              // "olleh"
console.log(reverseString("JavaScript"));         // "tpircSavaJ"

console.log(countCharacters("Hello World"));      // 11
console.log(countCharacters("JS"));               // 2

console.log(capitalizeWords("hello world"));      // "Hello World"
console.log(capitalizeWords("i love coding"));    // "I Love Coding"

console.log("\n===== ARRAY FUNCTIONS =====");
const numbers = [3, 7, 1, 9, 4, 6, 2];
console.log(findMax(numbers));                    // 9
console.log(findMin(numbers));                    // 1
console.log(sumArray(numbers));                   // 32
console.log(filterArray(numbers, (n) => n > 4)); // [7, 9, 6]
console.log(filterArray(numbers, (n) => n % 2 === 0)); // [4, 6, 2] (even numbers)

console.log("\n===== MATHEMATICAL FUNCTIONS =====");
console.log(factorial(5));                        // 120
console.log(factorial(0));                        // 1

console.log(isPrime(7));                          // true
console.log(isPrime(10));                         // false
console.log(isPrime(2));                          // true

console.log(fibonacci(8));                        // [0, 1, 1, 2, 3, 5, 8, 13]
console.log(fibonacci(1));                        // [0]