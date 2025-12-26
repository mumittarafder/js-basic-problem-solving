// parameter with default values

// function add(num1, num2 = 0){
//     const result = num1 + num2;
//     console.log(num1, num2, result);
//     return result;
//     }
//     const sum = add(5);
//     console.log(sum);


// different types of parameter with default values
function createUser(name = "", education = { }, age = 0, hobbies = [ ]) {

    }


// এমন একটি ফাংশন তৈরি কর যা তিনটি সংখ্যার যোগফল বের করবে। ডিফল্ট মান হিসেবে প্রতিটি প্যারামিটারের জন্য 0 সেট কর।

// function add3(num1 = 0,num2 = 0,num3 = 0, ){
//     const sum = num1+num2+num3;
//     return sum;
// }
// console.log(add3(3, 5, 0));


// তুই এমন একটি ফাংশন লিখবি, যেখানে টাকা জমা দেওয়ার সুযোগ থাকবে। যদি কোনো টাকার পরিমাণ না দেওয়া হয়, তাহলে জমা হিসেবে ডিফল্ট 50 টাকা দেখাবে।

// function depositM(amount = 50){
//     const depositMoney = amount;
//     return depositMoney + ' taka' + ' deposited to  your account';
// }
// console.log(depositM(100));


// এমন একটি ফাংশন তৈরি কর, যেখানে নাম আর তার মাসিক আয় নিবি। যদি নাম না দেওয়া হয়, তাহলে ডিফল্ট হিসেবে anonymous ইউজ করবি। আর মাসিক আয় দেয়া না থাকলে সেখানে ডিফল্ট হিসেবে 0 ইউজ করবি। 

// function totalIncome(income = 0, name = "anonymous"){
//     // const nameA = name ;
//     // const incomeA = income;
//     return name + income;

// }

// console.log(totalIncome(9));

// // check the position of the parameters
// function totalTestncome(name = "anonymous", income = 0){
//     // const nameA = name ;
//     // const incomeA = income;
//     return name + income;

// }

// console.log(totalTestncome("Mohammad"));



// এমন একটি ফাংশন বানা, যেখানে একটি অ্যারে প্যারামিটার নিবে। প্রতিটি উপাদানকে 2 দিয়ে গুণ করে নতুন অ্যারে রিটার্ন করবে। যদি অ্যারে না দেওয়া হয়, ডিফল্ট হিসেবে [5, 10, 15] সেট কর।


// function intoNum([num1 = 5,num2 = 10,num3 = 15]){
//     const result1 = num1 * 2; 
//     const result2 = num2 * 2; 
//     const result3 = num3 * 2; 

//     // let finalResult = result1, result2, result3; // because of comma operator js evaluated the 1st & 2nd value and throw way and then reutrns only the last value.

//     return [result1, result2, result3]; 
// }
// const final = intoNum([10, 20, 30]);
// console.log(final);


// একটি ফাংশন তৈরি কর, যা একটি অবজেক্ট প্যারামিটার নিবে। অবজেক্টে principal এবং rate থাকবে। যদি অবজেক্ট না পাঠানো হয়, ডিফল্ট principal 1000 এবং rate 5 রাখ। ফাংশন simple interest হিসাব কর, এই ফর্মুলা দিয়ে (principal * rate / 100), তাহলে রেজাল্ট রিটার্ন করবে।

// function interestRate({principal = 1000, rate = 0.05,  }){
//     const result = principal * rate;
//     return result;
// }
// console.log(interestRate({principal:100, rate: 0.20}));


// একটি ফাংশন তৈরি কর, যা একটি অবজেক্ট প্যারামিটার নিবে। অবজেক্টে salary এবং tax থাকবে। যদি অবজেক্ট না পাঠানো হয়, ডিফল্ট salary 50000 এবং tax 10 সেট কর। ফাংশন এর ভিতরে ট্যাক্স এর পার্সেন্ট দিয়ে ট্যাক্স এর টাকার পরিমান বের করবি তারপর স্যালারি থেকে ট্যাক্স এর টাকার পি পরিমান বিয়োগ করে রেজাল্ট রিটার্ন করবি।

// function taxCalculator({salary = 50000, incomeTax = 0.10 }){
//     const tax = salary * incomeTax;
//     const finalSalary = salary - tax;
//     return finalSalary;
// }

// console.log(taxCalculator({salary: 10000, incomeTax: .25}));