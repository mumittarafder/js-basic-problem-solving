// তোর এক বন্ধু তোকে বলল ক্যালকুলেটর বানাতে, কিন্তু ক্যালকুলেটরে শুধু যোগ বা বিয়োগ করার অপশন থাকলে হবে না। একটা ফাংশন লিখ, যেখানে দুইটা সংখ্যার গুণ বের করে দেখাস। যেমন, যদি 20 আর 15 পাঠালে আউটপুট হবে 300।


// function calculator(a, b){
//     console.log(a * b); 
//     return a * b;
    
// }
// calculator(20, 15);


// একটা ফাংশন লিখ, যেটা তিনটা সাবজেক্টের পরীক্ষার মার্কসের সমষ্টি তোকে দিবে।

// function marks(physics, chemistry, math){
//     console.log('total marks: ', physics + chemistry + math);
// }
// marks(95, 89, 99);
    

// বয়স বের করার একটা ফাংশন লিখ। যেটাকে তুই তোর কোন বছর জন্ম, সেটা বলবি। তারপর ফাংশনের ভিতরে এই বছর থেকে তোর জন্মসাল বিয়োগ করলে তোকে বলবে, তুই কত বছর বুইড়া হইছস (মানে তোর বয়স কত হইছে)।

// function currentAge(num1, num2){
//     const age = num2 - num1;
//     console.log("I am ", age, ' years old');
// }
// currentAge(1994, 2025);


// একটি ফাংশন লিখ, যেখানে চারটা সংখ্যার গড় বের করবে।

// function average(a, b, c, d){
//     const total = a + b + c + d;
//     console.log(total/4);
// }
// average(20, 20, 20, 40);



// তুই একটা দোকানে গেছিস, যেখানে প্রতিটা লাউ কেনার জন্য 35 টাকা লাগবে। এখন একটা ফাংশন লিখ, যা প্যারামিটার হিসেবে নিবে, তুই লাউয়ের জন্য কত টাকা দিতে চাস। তারপর ভাগ করে বলবে, তুই কয়টা লাউ কিনতে পারবি।


// function lawPrice(number){
//     const totalLaw = number / 35;
//     console.log("ami ", totalLaw, " ta law kinte parbo");
// }
// lawPrice(700);



// একজন দোকানদার প্রত্যেকটা আইটেমে 250 টাকা লাভ করে। একটা ফাংশন লিখ, যেখানে কোনো একটা জিনিসের কেনা দাম দিবি, তাহলে সে বিক্রির দাম (selling price) দিবে। 


// function buyPrice(number){
//     const sellPrice = number + 250;
//     console.log("selling price is ", sellPrice, ' taka');

// }
// buyPrice(1000);


// একটি ফাংশন লিখ, তারপর সেই ফাংশনকে তোর জন্মসাল প্যারামিটার হিসেবে দিবি। তারপর সে বলে দিবে, কোন বছর তোর বয়স 100 বছর হবে।


// function birthYear(number){
//     const hundreadYear = number + 100;
//     console.log("year ", hundreadYear, 'you will be 100 years old');
// }
// birthYear(1994);


// একটি ফাংশন লিখ, যেখানে প্যারামিটার হিসেবে দিবি, প্রতিদিন তুই কয় ঘণ্টা সময় মোবাইল ফোন ইউজ করস। তারপর সেই ফাংশন বের করবে, মাসে তুই কত ঘণ্টা সময় মোবাইল ফোন ইউজ করস। ধরে নে, এক মাসে 30 দিন হয়।


// function useMobile(number){
//     const monthMobile = number * 30;
//     console.log("you use your mobile phone for ", monthMobile, " hours every month");
// }
// useMobile(2);




// পিতা ও পুত্রের বয়সের সমষ্টি বের করার একটা ফাংশন লিখ। 


// function age(a, b){
//     const totalAge = a + b;
//     console.log("father and sons total age is ", totalAge, " years");
// }

// let fatherAge = 59;
// let sonAge = 31;

// age(fatherAge, sonAge);