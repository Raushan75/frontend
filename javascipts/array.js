// var a =[10,20,40]
// console.log(a);
// console.log(a[0])

// var arr1 =['rohit','raja']
// console.log(arr1);

// var arr2 =[12,4.5,'rohit','raja']

// console.log(arr2);
// console.log(arr2[arr2.length-1])

// var arr3 =[10,20,30,40]
// arr3.push(90)
// console.log(arr3);
// arr3.pop()
// console.log(arr3)

// arr3.unshift(30)
// console.log(arr3);

// arr3.shift()
// console.log(arr3)

// var arr5 =[11,99,36,56,58]
// arr5.splice(1,1)
// console.log(arr5);
// arr5.splice(1,0,55)
// console.log(arr5)

// console.log(arr5.reverse());
// console.log(arr5.sort())

var arr = [10,20,30,40]
// for(let a = 0;a< arr.length ; a++){
//     console.log(arr[a])
// }

for(value of arr){
    console.log(arr);
    
}

var arr2 = []
for(let a =0;a<100;a++){
    if(a%2==0){
        arr2.push(a)

    }
}
console.log(arr2);


var str ="Raushan kumar"
console.log(str.split(' '));
var jo=["raja","sharma"]
console.log(jo.join('-'));


var arr = [10, 20, 30, 40];

var arr2=[...arr]
console.log(arr2);
