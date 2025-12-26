// তোর দেওয়া array-এর মধ্যে যতগুলো উপাদান আছে, উপাদানের সংখ্যা জোড় নাকি বিজোড়, তা চেক কর। ফাংশন লিখে এটা করে দেখ।


// function oddEven(numbers){
//     const countLength = numbers.length;
    
//     if(countLength % 2 === 0){
//         return "it is even";
//     }
//     else{
//         return "it is odd";
//     }

// }

// const arrayNumbers = oddEven([1,2,3,4,555,432,6454,3234, 1]);
// console.log(arrayNumbers);

// // console.log(oddEven([5, 5, 6,45,4454, 7]));   // can also be written in one line



// ধর, তোকে এমন একটা ফাংশন বানাতে হবে, যেটাতে একটা নাম পাস করলে সেটার প্রথম অক্ষরটা রিটার্ন করবে। ধর 'Raju' দিলে 'R' রিটার্ন করবে।

// function firstL(str){
//     const fullName = str[0];
//     console.log(fullName);
// }
// firstL("Mohammad");




// তুই একটা ফাংশন বানাবি, যেটাতে একটা সংখ্যা দিবি। ফাংশনটা চেক করবে, সংখ্যাটা 10-এর বড় কি না। বড় হলে 10 দিয়ে ভাগ করবে। আর 10-এর ছোট হলে 10 দিয়ে গুণ করবে। তারপর রেজাল্ট রিটার্ন করবে। 


// function divInto(num){
//     if(num > 10){
//         const div = num / 10;
//         return div;
//     }
//     else{
//         const div = num * 10;
//         return div;
//     }
// }

// console.log(divInto(5));


// একটা ফাংশন বানা, যেটা একটা array নিবে এবং array-এর প্রথম এবং দ্বিতীয় উপাদান যোগ করে যোগফল রিটার্ন করবে।


// function sumofArr(str){
//     const sum = str[0] + str[1];
//     console.log(sum);
// }

// sumofArr([1, 23, 3534, 532,432324,3443]);


// একটা ফাংশন বানাবি, যেটা কোনো সংখ্যা n পাবে, আর সেই সংখ্যা দ্বিগুণ করে রিটার্ন করবে, যদি n পজিটিভ হয়। যদি n নেগেটিভ হয়, তাহলে তিনগুণ করে রিটার্ন করবে।


// function posNeg(n){
//     if(n >= 0){
//         return n * 2;
//     }
//     else{
//         return n * 3;
//     }
    
// }
// console.log(posNeg(1));


// তুই এমন একটা ফাংশন লিখবি, যা দুইটা নাম নিবে, প্রথম নাম আর দ্বিতীয় নাম। যদি প্রথম নামের দৈর্ঘ্য দ্বিতীয় নামের দৈর্ঘ্যের চেয়ে বেশি হয়, তাহলে true রিটার্ন করবে, না হলে false।



// function nameCom(a, b){

//     if(a.length > b.length){
//         return true;
//     }
//     else{
//         return false;
//     }
// }
// console.log(nameCom("Mohammad Abdul Mumit", "Tarafder"));



// তুই এমন একটি ফাংশন লিখ, যা দুইটি সংখ্যা নিবে এবং তাদের গুণফল রিটার্ন করবে। তবে, গুণফল 100-এর বেশি হলে শুধু তার অর্ধেক রিটার্ন করবে।


// function divResult(a, b){
//     const result = a * b;

//     if(result > 100){
//         return result/2;
//     }
//     else{
//         return result;
//     }
// }
// console.log(divResult(5, 100));