// |  # | Method           | Description                                            |
// | -: | ---------------- | ------------------------------------------------------ |
// |  1 | `Math.round(x)`  | Rounds `x` to the nearest integer                      |
// |  2 | `Math.floor(x)`  | Rounds `x` **down** to the nearest integer             |
// |  3 | `Math.ceil(x)`   | Rounds `x` **up** to the nearest integer               |
// |  4 | `Math.random()`  | Returns a pseudo-random number between `0` and `1`     |
// |  5 | `Math.min(...x)` | Returns the smallest value from a list                 |
// |  6 | `Math.max(...x)` | Returns the largest value from a list                  |
// |  7 | `Math.abs(x)`    | Returns the absolute value of `x`                      |
// |  8 | `Math.pow(x, y)` | Returns `x` raised to the power `y`                    |
// |  9 | `Math.sqrt(x)`   | Returns the square root of `x`                         |
// | 10 | `Math.sign(x)`   | Returns `-1`, `0`, or `1` depending on the sign of `x` |


// converts to nearest smallest absolute number
// console.log(Math.floor(4.7))
// console.log(Math.floor(4.2))


// converts to nearest greater absolute number
// console.log(Math.ceil(4.7))
// console.log(Math.ceil(4.2))


// produce random numbers every time you call.
// console.log(Math.random())
// console.log(Math.random())


// -----------------------------------practise

// সাতটা সংখ্যা 45, 11, 89, 23, 56, -12, -56-এর মধ্যে সবচেয়ে ছোট সংখ্যা বের কর।

// let numbers = [45, 11, 89, 23, 56, -12, -56];
// console.log(Math.min(...numbers));

// console.log(numbers.sort((a, b) => a - b));



// 7.6 এবং 7.2-কে তার নিকটবর্তী পূর্ণসংখ্যায় রূপান্তর কর।

// console.log(Math.round(7.6), Math.round(7.2));


// একটি ফাংশন লিখ, যেটা একটা দশমিকওয়ালা সংখ্যা ইনপুট প্যারামিটার হিসেবে নিবে। তারপর সেই ফাংশনের ভিতরে সেই সংখ্যাটিকে Math.round, Math.floor এবং Math.ceil ব্যবহার করে কনসোল লগ কর।


// function fractionNum (numbers){

//     for(const n of numbers){

//     console.log(Math.round(...numbers)); // only expects one number
//     console.log(Math.floor(...numbers)); // only expects one number
//     console.log(Math.ceil(...numbers)); // only expects one number
//     }

   
// }

// fractionNum([10.1, 22.5, 33.33]);



function fractionNum (numbers){

    for(const n of numbers){
    console.log(numbers);
    console.log(Math.round(n));
    console.log(Math.floor(n));
    console.log(Math.ceil(n));
    
    }

   
}

fractionNum([10.1,  22.5, 33.33]);




