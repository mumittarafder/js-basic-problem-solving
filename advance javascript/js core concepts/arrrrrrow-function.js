// if you have single return (as condition or result) then no need for "reture" keyword but if you have more than one return then you need the "return" keyword.


// *** একটি array-এর প্রথম ইনডেক্সের মান রিটার্ন করবে, এমন একটা অ্যারো ফাংশন লিখ।


// getNumbers = (numbers) => numbers[0];

// console.log(getNumbers([10,2,3,4]));

// *** তিনটি সংখ্যা নিয়ে তাদের গুণফল রিটার্ন করে, এমন একটা অ্যারো ফাংশন লিখ।

// const getSum = (num) => {
//     const sum = num[0] + num[1] + num[2];
//     return sum;
// }

// console.log(getSum([2,4,6]));

// *** এমন একটি arrow function তৈরি কর, যা কোনো প্যারামিটার নেয় না শুধু "unknown" রিটার্ন করে।

// const getUnknown = () => 'unkonwn';
// console.log(getUnknown("fsfd"));


// *** একটি object-এর মধ্যে নাম এবং পকেটে কত টাকা আছে এমন দুইটা প্রপার্টি আছে। এখন এমন একটা অ্যারো ফাংশন লিখ, যেটা টাকার পরিমাণকে 5 দিয়ে ভাগ করে ভাগফল রিটার্ন করবে। 

// const intoNum1 = (obj= { name, money}) => {
//     const sum = obj.money % 5;
//     return sum;
// };

// console.log(intoNum1({name: "Mohammad", money: 62}));


//  ACCCURATE SYNTAX

// const intoNum2 = (obj1) => {
//     const sum = obj1.money % 5;
//     return sum;
// };

// console.log(intoNum2({name: "Mohammad", money: 62}));


// *** জাভাস্ক্রিপ্টে কোনো একটা অ্যারের শেষ উপাদান পাওয়ার জন্য শেষ উপাদানের ইনডেক্স বের করতে হয়। শেষ উপাদানের ইনডেক্স বের করার সিস্টেম হচ্ছে, অ্যারের লেংথ বের করে সেটা থেকে 1 বিয়োগ করবি। এইটা আগে একটু প্র্যাকটিস করে ফেল। তারপর একটি array-এর প্রথম ও শেষ উপাদান যোগ করে যোগফল রিটার্ন করবে, এমন একটা arrow function লিখে ফেল।


// const sumOfArray = (numbers) => {
//     console.log(numbers.length);

//     const lastNum = numbers.length - 1;
//     // const sum = numbers[0] + numbers[lastNum];
//     const sum = numbers[0] + numbers[numbers.length - 1];
    
//     return sum;
// }

// console.log(sumOfArray([10, 2,334,54,32,90]));


// Another way of doing it

// const sumOfArray2 = (numbers) => {
    
//     const firstI = numbers[0];
//     const lastI = numbers.length -1;

//     const sum = firstI + numbers[lastI];
//     return sum;
// }

// console.log(sumOfArray2([2,56,677,4343,56,77,4,4,35,75,90]));



// এমন একটা ফাংশন তৈরি কর, যা দুইটা সংখ্যা যোগ করবে। প্রথম সংখ্যা না থাকলে 10, আর দ্বিতীয় সংখ্যা না থাকলে 5 ধরে যোগফল দেখাবে। এইটা Arrow function দিয়ে করবি।

// const sumOf2 = (a = 10, b = 5) => a + b;
// console.log(sumOf2());


// DESTRUCTURING with Default Values ( for array problem )

// const numOf2 = ([a = 10,b = 5] = []) => {

//     const sum = a + b;
//     return sum;
// };

// console.log(numOf2([15, 55, 64,53,543,42,324,32,5]));