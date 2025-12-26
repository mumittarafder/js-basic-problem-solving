// const actor = {
//     name: 'ananata',
//     age: 30,
//     phone: '0188232232',
//     money: 123132313
//     }

// const {name, age, phone, money} = actor; 

// const {name, age, phone, money} = actor; 

// // console.log(name,"\n",age,"\n", phone);


// const book = { title: "1984", author: "George Orwell" };

// const { title, author} = book;

// console.log(title);
// console.log(author);



// const numbers = [45, 99, 10];
// const [first, second, third] = numbers;

// console.log(first + second);
// console.log(second);
// console.log(third);


// অবজেক্ট থেকে brand প্রোপার্টি আলাদা কর। const product = { name: "Laptop", price: 50000, brand: "Dell" };

// const product = { name: "Laptop", price: 50000, brand: "Dell" };

// const {brand} = product;
// console.log(brand);


// তিনটা সংখ্যার একটা অ্যারে থেকে `destructuring` করে সেকেন্ড সংখ্যাটা আলাদা করে second নামক ভেরিয়েবলে রাখ। 

// const numbers = [10, 12, 13];
// const [first, second, third] = numbers;

// console.log(second);



// অ্যারে থেকে প্রথম দুইটা উপাদান বের কর। const colors = ["red", "blue", "green", "yellow"];

// const colors = ["red", "blue", "green", "yellow"];
// [first, second, third, fourth] = colors;

// console.log(first, second);


// অ্যারের প্রথম এবং শেষ উপাদানকে destructuring করে two এবং eight নামের ভেরিয়েবলে রাখ। const digits = [2, 4, 6, 8]।

// const digits = [2, 4, 6, 8];

// [two, , , eight] = digits;   //  you can skip item in array with comma.

// console.log(two, eight);


// ফাংশন রিটার্ন থেকে ডিস্ট্রাকচারিং করে প্রথম এবং দ্বিতীয় ভ্যালু আলাদা কর। function multiply(a, b) { return [a * 3, b * 3]; }।

// function multiply(a, b) { 
//     return [a * 3, b * 3]; 
// };

// const [first, second] = multiply(9, 3);

// console.log(first, second);



// person অবজেক্ট থেকে name এবং city আলাদা কর। আর phone না থাকলে ডিফল্ট ভ্যালু N/A সেট কর। const person = { name: "Rahim", city: "Dhaka" }।

// const person = { name: "Rahim", city: "Dhaka"};

// const {name, city, phone ="N/A"} = person;

// console.log(name, city, phone);
