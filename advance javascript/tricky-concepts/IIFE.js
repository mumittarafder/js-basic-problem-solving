// অনেক সময় এক কাজ একবারই করতে হয় তখন IIFE খুব কাজে লাগে। যেমন, তুই কোন একটা সফটওয়্যার স্টার্ট করবি। যেটাকে বলে initialize করবি। তো এই ইনিশিয়ালাইজ এর কাজ কিন্তু একবারই হবে। অর্থাৎ তুই মোবাইল অন করার সময় যা যা সেট করা দরকার সেগুলা কিন্তু একবারই করতে হবে। এইসব ক্ষেত্রে IFFE খুব দরকার হয়। 

// (function () {
//     console.log("Application initializing...");
//     // Perform some setup
// })();




// (function () {
//     console.log("This is an IIFE!");
// })();



// (() => {
//     console.log("Arrow function IIFE !");
// })();


// একটা IIFE বানা যেটা নিজে থেকে console এ "I am isolated from outer scope!" প্রিন্ট করবে।

// (function () {
//     console.log("I am isolated from outer scope!");
// }) ();



// অ্যারো ফাংশন দিয়ে একটা IIFE বানা, যেটা প্রিন্ট করবে "borrow from arrow"।

// (() => {
//     console.log("borrow from arrow");
// })();

// একটা IIFE বানা যেটা temperature প্যারামিটার নেবে এবং কেলভিন থেকে সেলসিয়াসে কনভার্ট করবে। কনভার্ট করার ফর্মুলা হলো: celsius = kelvin - 273.15। তারপর কনভার্ট করা মানটা প্রিন্ট কর।

(function(temperature){
    let celsius = temperature -  273.15;
    console.log(`Temperature is ${celsius.toFixed(2)} celsius`);
})(300);