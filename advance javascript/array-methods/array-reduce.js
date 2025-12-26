//  structure

// // (accumulator, currentValue) => doSomeWork
// (accumulator, currentValue) => accumulator + currentValue
// numbers.reduce((accumulator, currentValue) => doSomeWork, initialValue)



// const numbers = [4, 5, 7, 1, 2, 66];
// const total = numbers.reduce((sum, num) => sum + num, 0);
// console.log(total);


// Output: 85


// তোর কাছে একটা array আছে: [5, 10, 15, 20, 25]। তুই একটা প্রোগ্রাম লিখে দেখ, সব সংখ্যার যোগফল কত হয় reduce দিয়ে। 

// const numbers = [5, 10, 15, 20, 25];

// const getNum = numbers.reduce((total, number) => total + number, 0);

// console.log(getNum);


// তুই একটা দোকানের মালিক। তোর পণ্যগুলা: [{name: 'shampoo', price: 100}, {name: 'soap', price: 50}, {name: 'toothpaste', price: 75}]। সব পণ্যের মোট দাম বের কর reduce ব্যবহার করে।

// const products = [
//     {name: 'shampoo', price: 100}, 
//     {name: 'soap', price: 50}, 
//     {name: 'toothpaste', price: 75}

// ];

// const sumOfProducts = products.reduce((total, p) => total + p.price, 0);

// console.log(sumOfProducts);


// ধর, তুই একটা product-এর list বানাইছিস: [{name: 'Pen', price: 5}, {name: 'Book', price: 50}, {name: 'Bag', price: 100}]। এবার সব পণ্যের দাম যোগ কর reduce দিয়ে। 


// const productList = [
//     {name: 'Pen', price: 5}, 
//     {name: 'Book', price: 50}, 
//     {name: 'Bag', price: 100}
// ];

// const totalPrice = productList.reduce((sum, price) => sum + price.price, 0);
// console.log(totalPrice);


// reduce দিয়ে [1, 2, 3, 4, 5] সব সংখ্যার গুণফল বের কর।


// const numbers = [1, 2, 3, 4, 5];

// const totalSum = numbers.reduce((sum, num) => sum + num, 0);
// console.log(totalSum);


// ***** [10, 20, 30, 40, 50] এই অ্যারে reduce ব্যবহার করে সর্বোচ্চ মান বের কর।


// const bigNumbers = [10, 20, 30, 40, 50, 40];

// const getBig = bigNumbers.reduce((big, num) => Math.max(big, num), 0);
// console.log(getBig);


// একটা অ্যারে বানা [100, 200, 300, 400]। reduce দিয়ে সব সংখ্যার যোগফল বের কর এবং ইনিশিয়াল ভ্যালু হিসেবে 50 ব্যবহার কর।

// const numbers = [100, 200, 300, 400];

// const getBigNum = numbers.reduce((total, num) => total + num, 50);
// console.log(getBigNum);