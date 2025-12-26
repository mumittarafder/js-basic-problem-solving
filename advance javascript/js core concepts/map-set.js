// SET---------------

// const mySet = new Set([1, 2, 3, 4, 5]);
// console.log(mySet);

// const numbers = [1, 2, 2, 3, 4, 4, 5];
// const uniqueNumbers = new Set(numbers);
// console.log(uniqueNumbers);


// unique array using spread operator
// const numbers = [1, 2, 2, 3, 4, 4, 5];
// const uniqueArray = [...new Set(numbers)];
// console.log(uniqueArray);


// *** set elements
// const mySet = new Set();
// mySet.add(10);
// mySet.add(20);
// mySet.add(10);
// mySet.add(30);
// console.log(mySet);


// // find an element
// console.log(mySet.has(20));

// // delete an element
// mySet.delete(10);
// console.log(mySet);


// MAP------------

// const myMap = new Map();
// myMap.set("name", "Rahim");
// myMap.set("age", 25);
// myMap.set("points", 30)
// console.log(myMap.size);
// console.log(myMap.get("name"));
// console.log(myMap.get("age"), "years old");


//  practise ---------------------------------------------

// ডুপ্লিকেট বাদ দিয়ে একটা নতুন সেট তৈরি কর [1, 2, 2, 3, 4, 4, 5]।

// const arr1 = [1, 2, 2, 3, 4, 4, 5];
// const arr2 = new Set(arr1);
// // const arr2 = [...new Set(arr1)];

// console.log(arr2);


// নতুন একটা সেট বানিয়ে সেখানে 10, 20, 10, 30 এই উপাদানগুলো যোগ কর। তারপর সেটটাকে কনসোলে দেখাও।

// const arr3 = new Set();
// arr3.add(10);
// arr3.add(20);
// arr3.add(10);
// arr3.add(30);
// console.log(arr3);


// নতুন একটা সেট বানিয়ে সেখানে 10, 20, 10, 30 এই উপাদানগুলো যোগ কর। তারপর সেটটাকে কনসোলে দেখাও।

// arr4 = new Set();
// arr4.add(10);
// arr4.add(20);
// arr4.add(30);
// arr4.delete(30);
// console.log(arr4);


// Array-এর মধ্যে [1, 2, 3, 4, 2, 1, 5, 5] উপাদানগুলো নিয়ে সেট তৈরি কর এবং সেই সেটকে array-তে রূপান্তর কর।

arr5 = new Set();
arr5.add(1);
arr5.add(2);
arr5.add(3);
arr5.add(4);
arr5.add(2);
arr5.add(1);
arr5.add(5);
arr5.add(5);


console.log([...new Set(arr5)]);