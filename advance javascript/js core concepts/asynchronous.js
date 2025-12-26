// structure
// `setTimeout(() => { console.log(3) }, 4000);` — sets a timer to run the arrow function that logs `3` after 4000 milliseconds (4 seconds).

//  setTimeout(...)
// A built-in JavaScript function.
// It takes two arguments:
// A function to run after a delay
// The delay time in milliseconds

// set timeout

// console.log(1);
// console.log(2);
// setTimeout(()=>{console.log(3)}, 4000);
// console.log(4);
// console.log(5);
// console.log(6);



// set interval

// setInterval(()=>{
// console.log('I M U')
// }, 1000)



// practise --------------------

// দুই সেকেন্ড পর পর একটা একটা করে সংখ্যা দেখাবে। 131 থেকে শুরু হবে এবং প্রতিবার দুই করে বাড়বে। 

// let num = 131;
// setInterval(() => {
//     num = num + 2; // Re-declared every 2 seconds
//     console.log(num);
// }, 2000);


// setTimeout() দিয়ে একটা ফাংশন তৈরি কর, যেখানে 3 সেকেন্ড পর “I wasted 3 seconds of my life by looking at screen and doing nothing” প্রিন্ট হবে।

// setTimeout(() => {
//     console.log("I wasted 3 seconds of my life by looking at screen and doing nothing");
// },3000);


// দুই সেকেন্ড পরপর কনসোলে I am learning javascript লগ করবি এবং ৬ বার আউটপুট দেখানোর পর থেমে যাবে। 

// let num = 0;
// const learnJs = setInterval(() => {
//     num++;
//     console.log("I am learning javascript");

//     if (num > 5) {
//         clearInterval(learnJs);
//     }
// }, 2000);
