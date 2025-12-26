// তুই teacher নামে একটা অবজেক্ট বানা। এইটার মধ্যে টিচারের নাম থাকবে। উনি কোন সাবজেক্ট পড়ান, সেটার নাম থাকবে; স্যারের বয়স, বাসা কোথায়— এই টাইপের পাঁচটা জিনিস থাকবে। 

// const teacher = {
//     name: 'akkas sir' ,
//     age: 45,
//     address: 'habiganj sadar',
//     married: true,
//     hasKids: true,
//     'fav places': ['habiganj', 'bandarban', 'sylhet', 'khagrachori'],
// }
// teacher.age = 55;
// console.log(teacher.age);   // dot notation
// console.log(teacher['age']);  // bracket notation
// console.log(teacher['fav places']);
// console.log(teacher['fav places'][0]);



// একটা family অবজেক্ট বানা। যার মধ্যে একটা প্রোপার্টি হবে father সেটার মানও আরেকটা অবজেক্ট এবং ফাদারের মধ্যে তোর আব্বুর নাম, বয়স এবং পেশা (profession) থাকবে। একইভাবে family অবজেক্টে mother নামে আরেকটা প্রোপার্টি থাকবে, সেই প্রোপার্টির মানও আরেকটা অবজেক্ট। আর mother-এর অবজেক্টের মধ্যে তোর আম্মুর নাম, বয়স আর পেশা থাকবে। এখন তোর কাজ হচ্ছে, mother-এর age প্রোপার্টি বের কর। তারপর তোর আব্বুর age-এর মান বের কর। তারপর এই দুইটা age-এর যোগফল বের করে সেটা আউটপুট হিসেবে দেখা।



// const family = {
    
//     father: {
//         name: 'karim',
//         age: 33,
//         profession: 'manga artist',

//     },

//     mother: {
//         name: 'sakura',
//         age: 34,
//         profession: 'medical ninja',

//     }
// }

// console.log(family.mother.age + family.father.age);



// একটা college অবজেক্ট বানা। যার নাম ndc, স্থাপিত (established) 1949, গ্রুপ (groups) ['Science', 'Arts', 'Commerce']। এইবার তোর কাজ হবে সেকেন্ড groups-এর মান অর্থাৎ 1 ইনডেক্সের মান বের কর।


// const college = {
//     name: 'ndc',
//     established: 1949,
//     group: ['Science', 'Arts', 'Commerce'],
// }


// console.log(college.group[1]);


// বই নামে একটা অবজেক্ট বানিয়ে ফেল। সেটার মধ্যে বইয়ের নাম, লেখক, দাম ইত্যাদি থাকবে। তারপর অবজেক্টের সব প্রোপার্টি (keys) এবং সব ভ্যালু (values) কনসোল লগ কর।


// const book = {
//     name: 1984,
//     author: 'Goerge orwell',
//     price: 45,
// }

// const keys = Object.keys(book);
// const values = Object.values(book);

// console.log(keys, '\n', values);

// // console.log(Object.keys(book), '\n', Object.values(book));



// এই অবজেক্টটিতে চেক কর, author প্রোপার্টি আছে কি না। const article = { title: "Learning JS", category: "Programming" };

//*** .includes() only works for string or arrays. cant use it for plain object of function.

const article = { title: "Learning JS", category: "Programming" };

// const check = 'author' in article;
// // console.log(check);

// // another way of doing it

// const checkArt = Object.keys(article);
// const checkAuth = checkArt.includes('author');
// console.log(checkAuth);


// another way of doing it.

// if('author' in article){
//     console.log('true');
// }
// else{
//     console.log(false);
// }

//  another way 

// if(article.hasOwnProperty('author')){
//     console.log('true');
// }
// console.log('false');





// তোকে ল্যাপটপ নামের একটা অবজেক্ট দেয়া হলো— const laptop = { brand: "Dell", model: "Inspiron", price: 45000 }; এইবার for...in লুপ চালিয়ে প্রতিটি প্রোপার্টি এবং তার মান প্রিন্ট কর।


// const laptop = { brand: "Dell", model: "Inspiron", price: 45000 };

// for(const key in laptop){
//     const value = laptop[key];
//     console.log(key, 'is ', value);
// }



// একটা phone নামের অবজেক্ট আছে। const phone = { brand: "Samsung", model: "Galaxy S21", price: 85000 }; এইটার জন্য Object.keys ব্যবহার করে for...of লুপ চালিয়ে প্রতিটি প্রোপার্টি এবং তার মান কনসোল লগ কর।

// const phone = { brand: "Samsung", model: "Galaxy S21", price: 85000 };

// const keys = Object.keys(phone);

// for(const k of keys){
//     console.log(k, phone[k]);
// }



// const books = { book1 "Harry Potter", book2 "The Hobbit", book3 "Game of Thrones" }; এর ওপরে লুপ চালিয়ে সব বইয়ের নাম কনসোল লগ কর।

// const books = { book1: "Harry Potter", book2: "The Hobbit", book3: "Game of Thrones" };

// const value = Object.values(books);

// for(const v of value){
//     console.log(v);
// }


// সংখ্যার একটি অবজেক্ট দিলাম— const numbers = { a: 10, b: 20, c: 30, d: 40 }; এইবার বুদ্ধি খাটিয়ে এই অবজেক্টের সব প্রোপার্টির ভ্যালুগুলোর যোগফল বের কর।

// const numbers = { a: 10, b: 20, c: 30, d: 40 };

// const number = Object.values(numbers);

// let sum = 0;
// for(const n of number){
//     sum = sum + n;
// }
// console.log(sum);


// একটা player অবজেক্ট বানা, যেখানে name Messi, team Argentina, আর goals 91 থাকবে। Object.values ব্যবহার করে সব ভ্যালু বের কর।


// একটা building অবজেক্ট বানা, যার মধ্যে floors 10, address {street Main Road, city Dhaka}, আর type Commercial। এখন একটা for...in লুপ চালিয়ে সব প্রোপার্টি আর ভ্যালু প্রিন্ট কর।

// const building = {
//     floors: 10,
//     address: {
//         street: 'Main Road',
//         city: 'Dhaka',
//     },
//     type: 'commmercial',
// }

// for(const b in building){
//     const value = building[b];
//     console.log(b,value);
// }

/*

Problem 04 : Calculate Admission Final Score 
⚠️ Function Name Must be calculateFinalScore()
রাকিব একটি সফটওয়্যার কোম্পানিতে প্রোগ্রামার হিসেবে কাজ করছেন। তার ছোট ভাই, রাজিব, একটি বিখ্যাত বিশ্ববিদ্যালয়ে ভর্তি পরীক্ষা দিয়েছে। ভর্তি পরীক্ষার ফলাফল বিভিন্ন মানদণ্ডের উপর ভিত্তি করে নির্ধারিত হবে। রাজিবের পরীক্ষার স্কোর, স্কুলের গ্রেড, এবং অভিভাবকের প্রোফেশন (যদি "farmer" হয়) সবকিছু মিলিয়ে তার ফাইনাল স্কোর বের করতে হবে।তুমি যেহেতু রাকিবের সহকর্মী এবং ভালো প্রোগ্রামার, তাই রাকিব চায় তুমি একটি ফাংশন calculateFinalScore() বানিয়ে দাও, যা রাজিবের বিভিন্ন তথ্য ইনপুট হিসেবে নিয়ে ফাইনাল স্কোর বের করবে। 

ফাইনাল স্কোর যদি ৮০ বা তার বেশি হয়, তাহলে সে ভর্তি হতে পারবে। অন্যথায়, সে ভর্তি হতে পারবে না। 
Scoring Criteria

testScore:  ৫০ পয়েন্ট সর্বোচ্চ
schoolGrade : ৩০ পয়েন্ট সর্বোচ্চ
Parent Profession: যদি "farmer" হয়, ২০ পয়েন্ট

*/





function calculateFinalScore(obj) {
   
    if(obj.testScore > 50 || obj.schoolGrade > 30){
        console.log('fraud alert !!!');
    }
    
    else if(obj.testScore + obj.schoolGrade >= 60 && obj.isFFamily == true){
        console.log('true');
    }
    else if(obj.testScore + obj.schoolGrade >= 80 && obj.isFFamily == false){
        console.log('true');
    }
   
    // else if(typeof obj.name !== 'string' && typeof obj.testScore !== 'number' && typeof obj.schoolGrade !== 'number' && typeof isFFamily !== "boolean"){
        
    //     console.log('invalid input');

    // }

    else if(typeof obj !== 'object'){
        console.log('invalid input');
    }

    else{
        console.log('false');
    }

}

calculateFinalScore('df');






// function calculateFinalScore(obj) {
//     const testScore = Object.values(obj)[1];
//     console.log(testScore);
//     // if(obj.testScore > 50 || obj.schoolGrade > 30){
        
//     // }
// }


