// for each
var arr = [10, 25, 4, 36];
arr.forEach(function run(ele, idx) {
  console.log(ele, idx);
});

var arr2 = arr.map((ele) => {
  return ele * 2;
});
console.log(arr2);

var arr3 = arr.map((ele) => {
  if (ele % 2 == 0) {
    return ele;
  } else {
    return ele + 1;
  }
});

console.log(arr3);

var arr4 = arr.filter((ele)=>{
    return ele <36
})
console

var arr4 = ["apple","banana","mango","apple","banana","apple"]
var arr5 = arr4.reduce((acc,val)=>{
    acc[val] = (acc[val] || 0) + 1;
    return acc
},{})
console.log(arr5);

var arr8 =[10,23,60,68]
var arr9 = arr8.find((e)=>{
    return e == 68
})
console.log(arr9)

var arr10 = arr8.findIndex(a=>a%10==0)
console.log(arr10)