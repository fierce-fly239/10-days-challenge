// Task 1 - Hello
// name and city won't change so const, age will so let
const name = "Vrishank";
const city = "Gurgaon";
let age = 18;
console.log(name);
console.log(city);
console.log(age);

// Task 2 - Introduction
// backticks + ${} to put the variables inside the sentence
console.log(`Hi, I am ${name}. I am ${age} years old and I live in ${city}.`);

// Task 3 - Rectangle
let width = 8;
let height = 5;
console.log("Area:", width * height);
console.log("Perimeter:", 2 * (width + height));

// Task 4 - Celsius to Fahrenheit
// formula: F = C x 9 / 5 + 32
let c = 37;
let f = c * 9 / 5 + 32;
console.log(`${c}°C = ${f}°F`);

// Task 5 - typeof
// one variable of each type
let str = "hello";
let num1 = 42;
let isHappy = true;
let nothing;
let empty = null;
console.log(typeof str);
console.log(typeof num1);
console.log(typeof isHappy);
console.log(typeof nothing);
console.log(typeof empty); // says object, old JS bug

// Task 6 - Predict, then run
// + with text joins, - * / turn text into numbers
console.log("5" + 2);
console.log("5" - 2);
console.log("5" * "2");
console.log(Number("abc"));
console.log(true + 1); // true counts as 1

// Task 7 - Swap
// keep a in temp so we don't lose it
let a = 10;
let b = 20;
let temp = a;
a = b;
b = temp;
console.log(`a = ${a}, b = ${b}`);

// Task 8 - Remainder and digits
// % 10 gives the last digit, / 10 and Math.floor removes it
let num = 4567;
console.log("Last digit:", num % 10);
console.log("Without last digit:", Math.floor(num / 10));
console.log("Remainder of 7 / 2:", 7 % 2);
console.log("Remainder of 10 / 2:", 10 % 2);

// Bonus - Split the bill
// toFixed(2) keeps exactly 2 decimals
let bill = 1250;
let friends = 4;
console.log("Each pays:", (bill / friends).toFixed(2));
