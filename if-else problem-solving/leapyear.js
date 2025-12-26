// *** এখন একটা প্রোগ্রাম লিখ, যেটা দিয়ে বোঝা যাবে, কোনো একটি বছর Leap Year কি না। যদিও কোনো একটি বছর Leap Year কি না, তা বোঝার জন্য দুটি সিস্টেম রয়েছে.


// function leapYear(numbers){
//     if(numbers % 400 == 0){
//         return numbers + ' is a leap year';
//     }
//     else if(numbers % 400 == 1 && numbers % 100 == 0) {
//         return false;
//     }
//     else if(numbers % 4 == 0){
//         return numbers + ' is a leap year';
//     }
//     else{
//         return false;
//     }
// }

// // console.log(leapYear(2025));
// // console.log(leapYear(2026));
// // console.log(leapYear(2027));
// // console.log(leapYear(2028));
// // console.log(leapYear(2029));


// // another wat to console.log by putting the parameter inside a variable.

// const isLeapYear1 = leapYear(2028);
// console.log(isLeapYear1);



// একটা function লিখ, যেটা একটা income amount প্যারামিটার হিসেবে নিবে এবং কোনো tax bracket-এ পড়ে সেটা রিটার্ন করবে। ইনকাম যদি ≤ 50,000-এর নিচে হয়, তাহলে 10 রিটার্ন করবে। ইনকাম 50,001–100,000-এর মধ্যে হলে 20 ট্যাক্স হবে। আবার 100,001–200,000-এর মধ্যে হলে 30, আর $200,000 ওপরে হলে 40 পার্সেন্ট ট্যাক্স হবে। ফাংশন থেকে শুধু সংখ্যা রিটার্ন করবি। কোনো পার্সেন্টেজ চিহ্ন রিটার্ন করবি না। 


// function taxAmount(numbers){
//     if(numbers <= 50000){
//         return numbers * .10 ;
//     }
//     else if(numbers >= 50001 && numbers <= 100000){
//         return numbers * .20;
//     }
//     else if(numbers >= 100001 && numbers <= 200000){
//         return numbers * .30;
//     }
//     else if(numbers > 200000){
//         return numbers * .40;
//     }

// }
// console.log(taxAmount(500000));

// const tax = taxAmount(5000);
// console.log(tax);




// *** একটা প্যাকেজ ডেলিভারির খরচ হিসাব কর। যেখানে 10kg-এর কম হলে 100 টাকা। আর 20kg-এর কম হলে 300 টাকা। 50 kg-এর কম হলে 1000 টাকা। আর তার বেশি হলে কেজিপ্রতি 100 টাকা করে খরচ দিতে হবে।


// function deliverCost(amount){
//     if(amount <= 10){
//         return 100 + ' taka';
//     }
//     else if(amount <= 20){
//         return 300 + ' taka';
//     }
//     else if(amount <= 50){
//         return 1000 + ' taka';
//     }
//     else if(amount > 50){
//         return amount * 100 + ' taka';
//     }
// }
// console.log(deliverCost(100));


// একটা function বানা, যেটা marks input নিবে এবং তারপর 80 বা তার ওপরে হলে A, 70 থেকে 79 হলে B, 60 থেকে 69-এর মধ্যে হলে C, 50 থেকে 59-এর মধ্যে হলে D, আর 50-এর নিচে হলে F গ্রেড return করবে। 


// একটি ফাংশন লিখ যেটা ইনপুট হিসেবে একটা অ্যারে নিবে যে অ্যারের মধ্যে অনেকগুলা বছর থাকবে। তারপর সেই অ্যারের মধ্যে যতগুলো লিপ ইয়ার আছে সেটা কাউন্ট করবে। ফাইনালি মোট কয়টা লিপইয়ারওয়ালা বছর পাইছে সেই সংখ্যাটা রিটার্ন করবে। 


// function leapYear(year){
   
   
//         if(year % 400 == 0){
//             return true;
//         }
//         else if(year % 400 == 1 && year % 100 == 0){
//             return false;
//         }
//         else if(year % 4 == 0){
//             return true;
//         }
//         else if(year % 4 == 1){
//             return false;
//         }
//     }

    
// function count(numbers){
//     let sum = 0;
//     for(const num of numbers){
//         if(!leapYear(num)){
//             sum = sum + 1;
//         }
//     }
//     console.log(sum);
// }

// count([2024, 2028, 2029, 2032, 2045]);

