//  Array Map

// function doubleAll (numbers){
//     const doubled = [ ];
//     for(const num of numbers) {
//         const value = num * 2;
//       doubled.push(value);
//         }
//         return doubled;
//       }
    
//     const numbers = [4, 5, 2, 8, 10];
//     console.log(doubleAll(numbers));


// const numbers = [4, 5, 2, 8, 10];
// const result = numbers.map(num => num * 2);
// console.log(result);


// const friends = ['Tom', 'Jhon', 'Micheal', 'Oliver'];
// const lengths = friends.map(frnd => frnd.length);
// const firstLetters = friends.map(friend => friend[0]);

// const letters = friends.map(friend => console.log(...friend));  // map এবং forEach কাছাকাছি জিনিস, কিন্তু পার্থক্য হইল map রেজাল্টকে অ্যারেতে return করবে, আর forEach করবে না।

// *** FOREACH does not return anything useful so it is always returns undefined.

// console.log(lengths);
// console.log(firstLetters);


//  Array Filter

// const players = [75, 65, 67, 71, 55, 59];
// const selected = players.filter(p => p > 70);

// console.log(selected);


// const friends = ['tom', 'john', 'micheal', 'oliver', 'tim', 'joshna'];
// const oldFriends = friends.filter(friend => friend.length < 4);
// console.log(oldFriends);


// Array Find

// আবার filter যদি শর্ত পূরণ করে এমন কোনো উপাদান না পায়, তাহলে রিটার্ন হিসেবে একটা খালি অ্যারে ( [ ] ) রিটার্ন করবে। অন্যদিকে find যদি কোনো ম্যাচিং উপাদান না পায়, যেটা শর্ত পূরণ করবে, তাহলে সে undefined রিটার্ন করবে। 

// const players = [75, 65, 67, 60, 71, 55, 59];
// const selected = players.find(player => player > 70);
// console.log(selected);



// Find Index

// ম্যাচিং কোনো উপাদান পেলে find উপাদানের মান দিয়ে দেয়। আর findIndex দিয়ে দিবে প্রথম যে উপাদান শর্ত পূরণ করবে, তার index-এর মান। যদি পুরা অ্যারের কোনো উপাদানও শর্ত পূরণ না করে, তাহলে রিটার্ন করবে -1, কারণ -1 ইনডেক্স মানে সেই উপাদানটা অ্যারের মধ্যে নাই। 

// const numbers = [10, 25, 30, 50];
// const index = numbers.findIndex(num => num > 27);
// console.log(index); 

// Output: 2

// const veryBig= numbers.findIndex(num => num > 100);
// console.log(veryBig);

// Output: -1



// Practise

// একটা স্ন্যাক্সের দোকানে বিভিন্ন আইটেম আছে, যেগুলার দাম এভাবে আছে: [30, 45, 20, 60, 10]। তুই সবগুলা আইটেমের দাম 13 টাকা করে বাড়াইতে চাস। এই কাজটা map দিয়ে করে দেখ।


// const item = [30, 45, 20, 60, 10];

// const price = item.map(num => num + 13);
// item.push(price);
// console.log(item);


// ধর, তোর একটা নামের লিস্ট আছে [ 'Messi', 'Maradona', 'Pele', 'Zidane', 'Ronaldo']। তুই চাস, লিস্ট থেকে 5 অক্ষরের বেশি যাদের নাম, শুধু তাদেরকে একটা আলাদা লিস্টে রাখবি। filter দিয়ে করে দেখ কীভাবে হবে।

// const names = [ 'Messi', 'Maradona', 'Pele', 'Zidane', 'Ronaldo'];

// const findName = names.filter(n => n.length > 5);
// console.log(findName);


// তোর একটা number লিস্ট আছে [10, 15, 20, 25, 30, 35]। তুই এমন একটা প্রোগ্রাম লিখে দেখ, যা 20-এর ওপরে প্রথম যে সংখ্যাটা আছে, সেটা খুঁজে বের করে দিবে।

// const numbers = [10, 15, 20, 25, 30, 35];

// const findNum = numbers.find(n => n > 20);

// console.log(findNum);



// তোর কিছু হাইটের ডেটা আছে, যেমন: [65, 70, 68, 72, 68, 73]। 69 ইঞ্চির বেশি লম্বা যাদের হাইট আছে, তাদের শুধু খুঁজে বের কর filter দিয়ে।

// const height = [65, 70, 68, 72, 68, 73];

// const findHeight = height.filter(h => h > 69);
// console.log(findHeight);


// তোর কাছে কিছু সংখ্যা আছে: [7, 10, 15, 20, 25, 30]। তুই চাস প্রত্যেক সংখ্যা 3 দিয়ে ভাগ করলে কত হয়, সেটা এক এক করে দেখতে। map ইউজ করে প্রোগ্রাম লিখ।

// const numbers = [7, 10, 15, 20, 25, 30];

// const find3 = numbers.map(n => (n / 3).toFixed(2));
// console.log(find3);



// তোর বন্ধুদের নামের লিস্ট আবারও আছে ['Leonardo', 'Brad Pitt', 'Kate Winslet', 'Audrey Hepburn', 'Johnny Depp']। থার্ড অক্ষর বের করতে চাস প্রত্যেক বন্ধুর নামে। map দিয়ে কাজটা করে ফেল। 

// const name = ['Leonardo', 'Brad Pitt', 'Kate Winslet', 'Audrey Hepburn', 'Johnny Depp'];

// const letter3 = name.map(n => n[2]);
// console.log(letter3);


// ধর, তুই একটা নামের array নিয়া আছিস: ['Tom', 'Harry', 'Sam', 'Jack']। এখন এমন নাম খুঁজে বের কর, যা 'H' দিয়া শুরু হয়। find ইউজ কর।

// const names = ['Tom', 'Harry', 'Sam', 'Jack'];

// const hName = names.find(n => n[0] === 'H');
// console.log(hName);


// তুই একটা array [1, 2, 3, 4, 5] নিয়া বসে আছিস। তুই একটা ফাংশন লিখ, যা forEach ইউজ করে প্রতিটা সংখ্যা console-এ প্রিন্ট করে।

// const numbers = [1, 2, 3, 4, 5];

// const printNum = numbers.forEach(n => console.log(n + 5));


// ['cow', 'goat', 'sheep', 'horse'] এই অ্যারে থেকে প্রতিটা নাম forEach দিয়ে console-এ প্রিন্ট কর।

// const animals = ['cow', 'goat', 'sheep', 'horse'];

// const printAnimals = animals.forEach(a => console.log(a));


