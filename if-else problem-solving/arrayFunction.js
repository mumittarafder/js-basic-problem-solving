// তোর এক বন্ধুর কাছে কিছু নম্বর আছে: [5, 15, 8, 7]। ওর চাওয়া অনুযায়ী, শুধু বিজোড় সংখ্যাগুলার যোগফল বের করে দে। এই কাজের জন্য একটা ফাংশন লিখে ফলাফলটা রিটার্ন কর।


// function findOdd(numbers){
//     let sum = 0;
//     for(const number of numbers){
//         if(number % 2 === 1){
//             sum = number + sum;

//         }
//     }
//     return sum;
// }
// const getNumbers = findOdd([5, 15, 8, 7]);
// console.log(getNumbers);


// একটা ফাংশন লিখে দেখ, যেটা array-এর প্রথম দুইটা উপাদানের মধ্যে যেটা ছোট সেটাকে রিটার্ন করবে। উদাহরণস্বরূপ, তুই যদি [20, 45, 78] পাঠাস, ফাংশন 20 রিটার্ন করবে।

// function smallNum(numbers){
//     const small = Math.min(...numbers);              // (...numbers) spread operator
//     console.log(small);
// }

// smallNum([20, 45, 78]);


// তুই একটা অ্যারে বানালি, যেখানে 1 থেকে 10 পর্যন্ত সংখ্যাগুলো রাখলি। এখন 7 নম্বর পজিশনের মানকে 30 দিয়ে আপডেট কর।

// let numbers = [3, 3, 5, 3,6, 4, 6, 7, 4, 77, 5, 43, 46];
// numbers[7] = 111;
// console.log(numbers);




// একটা ফাংশন লিখে দেখ, যেটা array-এর প্রথম দুইটা উপাদানের মধ্যে যেটা বর (bigger) সেটাকে রিটার্ন করবে। উদাহরণস্বরূপ, তুই যদি [20, 45, 78] পাঠাস, ফাংশন 78 রিটার্ন করবে।

// function bNum(bigNumber){
//     for(const num of bigNumber){
//         bigNum = Math.max(...bigNumber);  //spread operator
        
//     }
// }

// bNum([20, 45, 78]);
// console.log(bigNum);



// তুই তোর বয়স একটু লুকিয়ে-চুপিয়ে দেখাতে চাস। ধর, তোর বয়স 18-এর কম হলে তুই রিটার্ন 18, আবার 45-এর বেশি হলে তুই বলবি 45, আর এই দুইটার মাঝখানে কোনো সংখ্যা হলে সরাসরি সেই সংখ্যাটা রিটার্ন করে পাঠিয়ে দিবি। এমন একটা ফাংশন লিখ।


// function checkAge(ageNum){
//     if(ageNum < 18){
//         return 18;    }
//     else if (ageNum > 45){
//         return 45;
//     }
//     else{
//         return ageNum;
//     }
// }

// console.log(checkAge(65));



// তোর এক বন্ধুর কাছে একটা array আছে, যেমন: [2, 4, 5, 7, 8, 32, 45]। এখন এমন একটা ফাংশন তৈরি কর, যেটা শুধু array-এর 4 দিয়ে ভাগ যায়, এমন সংখ্যাগুলোর যোগফল দেখাবে।


// function divArr(numbers){
//     let sum = 0;

//     for(const num of numbers){
        
//         if(num % 4 == 0){
//             sum = num + sum;
            
//         }
//     }
//     console.log(sum);

// }
// divArr([2, 4, 5, 7, 8, 32, 45]);


// একটা ফাংশন লিখ, যা একটি নাম্বার নিবে এবং সেটি যদি 20-এর কম হয়, তবে নাম্বারটিকে দ্বিগুণ করবে, না হলে 20 দিয়ে ভাগ করবে।


// function twiceNum(numbers){
//     if(numbers < 20){
//         return number * 2;
//     }
//     else{
//         return numbers/20;
//     }
// }
// console.log(twiceNum(100));



// এমন একটা ফাংশন লিখ, যা array-এর মধ্যে শুধু নেগেটিভ সংখ্যাগুলোর যোগফল রিটার্ন করবে।

// function negSum(negNumbers){
//     let sum = 0;
//     for(const item of negNumbers){
//         if(item < 0){
//             sum = item + sum;
            
//         }
//     }
//     console.log(sum);
// }

// negSum([1,343,-3,-5]);


// একটা ফাংশন লিখ, যা একটি array নিবে এবং array-এর মধ্যে যে সংখ্যাগুলা 3 দিয়ে ভাগ যায়, তাদের গুণফল রিটার্ন করবি।

// function intoNum(arrNumbers){
//     for(const item of arrNumbers){
//         if(item % 3 == 0){
//             console.log(item * 3);
//         }
//     }
// }
// intoNum([3, 9, 3]);


  function isLeapYear(year) {
       if (year % 4 === 0) {
        return true;
       } else {
        return false;
       }
      }

    //   const isLipi1 = isLeapYear(2043);
    //   const isLipi2 = isLeapYear(2052);
    //   console.log(isLipi1); 
    //   console.log(isLipi2);
    
   