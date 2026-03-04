//Number methods
// let num = 1_000_000;
let number = 5.5;

//Rounding
console.log(Math.round(number)); //normal yaxlidlash
// console.log(Math.ceil(number)); // yuqoriga qarab yaxlidlash
// console.log(Math.floor(number));  //pastga qarab yaxlidlash  
// console.log(Math.trunc(number)); // nuqtadan keyinini olmaydi


//isNan - son emasmi 
//Nan - Not a Number
// console.log(isNaN(5345)); // false
// console.log(isNaN("Hello")); // true

//isFinite - cheksizmi
// console.log(isFinite('absd')); // false
// console.log(isFinite(5)); // true
// console.log(isFinite(Infinity)); // false

//parseInt and parseFloat
console.log(parseInt("100px")); // 100
//parseInt butun songa aylantiradi

console.log(parseFloat("5.5px")); // 5.5
//parseFloat qoldiq , haqiqiy songa ogiradi


let num = 123.654544;
console.log(num.toFixed(5)); // 123.65454
//toFixed - sonni nuqtadan keyin  belgilangan raqamgacha yaxlidlash


//random
// let randomNum = Math.random(); // 0 va 1 orasida tasodifiy son
// console.log(randomNum);

let randomNum = Math.floor(Math.random() * 100); // 1 dan 100 gacha tasodifiy son
console.log(randomNum);

//Math.max va Math.min
console.log(Math.max(1, 5, 3, 9)); // 9
console.log(Math.min(1, 5, 3, 9)); // 1 

//Math.pow - darajaga ko'tarish
console.log(Math.pow(2, 3)); // 2 ning 3-darajasi = 8
console.log(2 ** 5); // 2 ning 5-darajasi = 32
console.log(Math.abs(-155)); // 155 
