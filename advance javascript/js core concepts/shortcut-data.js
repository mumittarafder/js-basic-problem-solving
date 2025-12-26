// Logical && operator 
// &&= হলো একধরনের শর্টকাট অপারেটর। একে বলে Logical AND Assignment Operator। এটা বলে, ভেরিয়েবল যদি সত্যি (truthy) হয়, তাহলে ভ্যালু চেইঞ্জ করে দিবি। আর ভেরিয়েবল যদি X মিথ্যা (falsy) কিছু হয় (যেমন 0, null, undefined, false, NaN, ""), তাহলে কিছুই করবে না।

// Logiacal || operator
// অন্যদিকে ||= হলো Logical OR Assignment Operator। এটা বলে, ভেরিয়েবল যদি মিথ্যা (falsy) হয়, তাহলে ভেরিয়েবলের ভ্যালু চেইঞ্জ করে দিবি। আর ভেরিয়েবল যদি truthy কিছু হয়, তাহলে কিছুই করবে না।


// let a = 5;
// let b = a++;
// console.log(b); 

// let a = 5;
// let b = ++a;
// console.log(b);

// practise------------------>

// একটি ভেরিয়েবল a-কে 59 সেট করে এর মান একবার post-increment এবং একবার pre-increment করে দেখ, আউটপুট কী হয়।

// let a = 59;
// a++;
// ++a;
// console.log(a);


// oranges ভেরিয়েবলের প্রাথমিক মান 100 । oranges-কে 15 দিয়ে ভাগ কর এবং এই শর্টকাট অপারেটর ব্যবহার কর।

// let orange = 100;
// orange /= 15;
// console.log(orange);


// একটি ভেরিয়েবল mango = 20। mango &&= 10 ব্যবহার করলে ভেরিয়েবলের নতুন মান কী হবে, কেন?

// let mango = 20;
// mango &&= 10;
// console.log(mango);


// bananas ভেরিয়েবলের মান 50। এর সাথে 4 গুণ করে সেই মানটি নিজেই ধরে রাখতে হলে কোন শর্টকাট অপারেটর ব্যবহার করবি?

// let bananas = 50;
// bananas *= 4;
// console.log(bananas);


// একটি truthy ভেরিয়েবল grapes = 19 দিয়ে ||= অপারেটর ব্যবহার করলে এর মান কী হবে এবং কেন?

// let grapes = -19;
// grapes ||= 10;
// console.log(grapes)