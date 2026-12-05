console.log("hello");
var a = 10;
console.log(a);
var b = 20;
console.log(b);
var c = a + b;
console.log(c);
console.log("The sum of a and b is: " + c);
console.log("The value of a is: " + a);
console.log("The value of b is: " + b);
console.log("The value of c is: " + (a - b));
console.log("The value of c is: " + a * b);
console.log("The value of c is: " + a / b);
console.log("The value of c is: " + (a % b));

// primitive data types
var str = "Hello, World!";
console.log(str);
var num = 42;
console.log(num);
var isTrue = true;
console.log(isTrue);
var isFalse = false;
console.log(isFalse);
var nullValue = null;
console.log(nullValue);
var undefinedValue = undefined;
console.log(undefinedValue);

typeof str; // "string"
typeof num; // "number"
typeof isTrue; // "boolean"
typeof isFalse; // "boolean"
typeof nullValue; // "object"
typeof undefinedValue; // "undefined"

alert("Hello, World!");
confirm("Are you sure?");
prompt("Please enter your name:");
console.warn("This is a warning message.");
console.error("This is an error message.");
console.info("This is an informational message.");
console.debug("This is a debug message.");
console.table([
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
]);
console.group("Group 1");
console.log("Message 1");
console.log("Message 2");
console.groupEnd();

var a = "10";
var b = a;
console.log(b); // Output: '10'

var d = 12;
var e = String(d);
console.log(e); // Output: '12'
// postincrement
var f = 12;
f++; // Increment f by 1
console.log(f++); // Output: 12
console.log(f); // Output: 13
// preincrement
var g = 12;
++g; // Increment g by 1
console.log(g); // Output: 13

// type coercion
var h = "5";
var i = 10;
var j = h + i;
console.log(j); // Output: '510' (string concatenation)
var k = h * i;
console.log(k); // Output: 50 (numeric multiplication)
console.log(typeof j); // Output: 'string'

const m = 5;
const n = "5";
console.log(m == n);
console.log(m === n);

// logical operators
var p = 20;
var q = 10;
console.log(p && q);
console.log(p || q);
console.log(!p);
console.log(!q);

// conditional statements
var r = 15;
if (r > 10) {
  console.log("r is greater than 10");
} else {
  console.log("r is not greater than 10");
}
let gender = prompt("Please enter your gender (male/female): ");
if (gender === "female") {
  console.log("You are a female.");
  let age = Number(prompt("Please enter your age: "));
  if (age >= 18) {
    console.log("You are eligible to vote.");
  } else {
    console.log("You are not eligible to vote.");
  }
}else {
    console.log("Not allowed.");
}
// ternary operator
var s = 25;
var result = (s >= 18) ? "You are an adult." : "You are a minor.";
console.log(result);

// switch statement
var day = prompt("Please enter a day of the week (1-7): ");     
switch (day) {
  case "1":
    console.log("Monday");
    break;
  case "2":
    console.log("Tuesday");
    break;
    case "3":
    console.log("Wednesday");
    break;
    case "4":
    console.log("Thursday");
    break;
    case "5":
    console.log("Friday");
    break;
    case "6":
    console.log("Saturday");
    break;
    case "7":
    console.log("Sunday");
    break;
    default:
    console.log("Invalid day");
}


// loops
var t = 1;

while (t < 5){
    console.log("Hello");
    t++
}