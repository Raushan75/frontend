// function walk() {
//   console.log("walking...");
// }

// function sing() {
//   console.log("singing...");
// }
// function dance() {
//   console.log("dancing...");
// }
// walk();
// sing();
// dance();

function greed(a) {
  console.log("good evening", a);
}
greed(12);
greed("Rahul");

function add(a, b) {
  console.log(a + b);
}
add(20, 50);

function mul(a, b) {
  console.log(a * b);
}
mul(20, 50);
function sub(a, b) {
  console.log(a - b);
}
sub(100, 50);

function greet(user, age) {
  console.log("Good moring", user);
  if (age >= 18) {
    console.log("welcome to party");
  } else {
    console.log("not allowed");
  }
}
greet("Raushan", 24);

// fucntion declaration
function a1() {
  console.log("Hii");
}
// function express
var b1 = function () {
  console.log("hello guys");
};
//arrow function
var c1 = () => {
  console.log("user1");
};

// call back function

function d(){
    console.log("Hello Raushan")
}
function Hi(d){
    console.log("Hi Golu")
    d()
}
Hi(d)

function dada(){
    console.log("i am dada");
    function papa(){
        console.log("i am papa");
        
        function child(){
            console.log("I am child")
        }
        return child
    }
    return papa
}

dada()()()
