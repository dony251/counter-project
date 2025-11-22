//A. Part 1: Coding Questions (7.5 Grade):
//1. Convert the string "123" to a number and add 7.
let num = Number("123")+ 7
//  num = num+7
 console.log(num)


//  2. Check if the given variable is falsy and return "Invalid" if it is.
function checkFalsy(value) {
  if (!value) {
    return "Invalid";
  }
  return "Valid";
}
console.log(checkFalsy(0)); // "Invalid"


// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue
for (let i = 1; i <=10 ; i++) {
    if ( i % 2 ===0) continue;
    console.log(i); //1,3,5,7,9,
}


// 4. Create an array of numbers and return only the even numbers using filter method.
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let evens = arr.filter(num => num % 2 ===0);
console.log(evens); //[2,4,6,8]

//5. Use the spread operator to merge two arrays, then return the merged array.
let merged = [...[1, 2, 3], ...[4, 5, 6]];
console.log(merged); // [1,2,3,4,5,6]


// 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday).
function getDay(num) {
  switch(num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid";
  }
}
console.log(getDay(5)); // Thursday


// 7. Create an array of strings and return their lengths using map method.
let words = ["Dina", "Dina samy", "Dina samy Mohamed"];
let lengths = words.map(str => str.length);
console.log(lengths); // [1,2,3]


//8. Write a function that checks if a number is divisible by 3 and 5.
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  }
  return "Not divisible";
}
console.log(checkDivisible(15)); // Divisible by both


//9. Write a function using arrow syntax to return the square of a number.
const square = n => n * n;
console.log(square(5)); // 25


//10.Write a function that destructures an object to extract values and returns a formatted string.
function format(person) {
  const { name, age } = person;
  return `${name} is ${age} years old`;
}

console.log(format({name: "John", age: 25}));


//11.Write a function that accepts multiple parameters (two or more) and returns their sum.
function sum(...nums) {
  return nums.reduce((acc, cur) => acc + cur, 0);
}
console.log(sum(10, 20, 30, 40, 50)); // 150


//12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.
function waitThreeSeconds() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Success"), 3000);
  });
}

waitThreeSeconds().then(msg => console.log(msg));


//13. Write a function to find the largest number in an array.
function largest(arr) {
  return Math.max(...arr);
}
console.log(largest([6,3,7,5,9,4])); // 7


//14. Write a function that takes an object and returns an array containing only its keys.
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({name:"John", age:30})); // ["name","age"]


//15. Write a function that splits a string into an array of words based on spaces.
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox"));

// B. Part 2: Essay Questions

// 1. What is the difference between forEach and for...of? When would you use each?.
/*
forEach: بتمشي على كل عنصر في array، بس مينفعش توقفيها بـ break أو return.
for...of: بتمشي على عناصر array برضو، وتقدري توقفيها بـ break، ومش بتقبل callback.
نستخدم؟
forEach → لما تكوني عايزة تعملي عملية على كل عنصر ومش محتاجة توقفي النص.
for...of → لو عايزة لوب ممكن يتوقف، أو شكل كتابة أبسط بدون callback.
*/
// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. 
/*
 Hoisting: JavaScript بترفع تعريف المتغيرات والدوال لفوق قبل التنفيذ.
يعني الكود بيتقري من فوق لتحت، بس التعريف بيتجهز قبل ما يشتغل.

TDZ – Temporal Dead Zone:
المنطقة اللي ما تقدريش تستخدمي فيها المتغير لسه، وده بيحصل مع let و const.
 */
// 3. What are the main differences between == and ===?. 
//==: يقارن القيمة بس، وممكن يحول النوع لو مختلف.

// ===: يقارن القيمة والنوع مع بعض بدون تحويل.
// 4. Explain how try-catch works and why it is important in async operations. 
// try: الجزء اللي ممكن يحصل فيه خطأ.

// catch: اللي هيمسك الخطأ ويمنع البرنامج يقع.

// ✔ ليه مهمة في الـ async؟

// لأن الأخطاء في async (زي fetch, await) بيبقى صعب تتعرف عليها،
// فـ try-catch بتمنع التطبيق يهنّج وبتخليكي تتعاملي مع الأخطاء بسهولة.
// 5. What’s the difference between type conversion and coercion? Provide examples of each.
// Type Conversion (تحويل يدوي):
// إنتي اللي بتحولي النوع بإيدك.

// Type Coercion (تحويل تلقائي):
// JavaScript بتحول النوع لوحدها عشان العملية تمشي.

// ✔ أمثلة:
// Type Conversion (يدوي):
// Number("5");  // 5
// String(10);   // "10"

// Type Coercion (تلقائي):
// "5" + 2  // "52" ← حولت الرقم لنص
// "5" - 2  // 3   ← حولت النص لرقم






