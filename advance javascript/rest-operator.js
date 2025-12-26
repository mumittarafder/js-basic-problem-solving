// // for array
// const [first, second, ...rest] = [10, 20, 30, 40, 50];

// console.log(first);
// console.log(second);
// console.log(rest);


// const person = { name: 'Alice', age: 25, city: 'Dhaka', country: 'Bangladesh' };

// // for object
// const { name, city, ...details } = person;

// console.log(name);
// console.log(city);
// console.log(details);


// for function

// function multiply(multiplier, ...numbers) {
//     console.log(numbers);
// }
    
// multiply(2, 1, 2, 3);
// multiply(3, 4, 5, 6);


// practise ---------------------------->

// একটা product অবজেক্ট আছে const product = { name: "Laptop", price: 50000, brand: "Dell" }; এইটা থেকে name বাদে বাকি প্রোপার্টিগুলা আলাদা একটা অবজেক্টে রাখ। 

// const product = { name: "Laptop", price: 50000, brand: "Dell" };

// const {name, ...others} = product;

// console.log(others);


// const project = { id: 101, title: "Web App", budget: 3000, client: "Tech Corp" }; এখানে title বাদে বাকি প্রোপার্টিগুলা আলাদা একটা অবজেক্টে রাখ।

// const project = { id: 101, title: "Web App", budget: 3000, client: "Tech Corp" };

// const {title, ...others} = project;

// console.log(others);


// const programmer = { name: "Sophia", language: "JavaScript", experience: 5, specialty: "Frontend", tools: "React" }; এখানে language আর specialty আলাদা প্রোপার্টি হিসেবে রেখে বাকিগুলা details নামে একটা অবজেক্টে রাখ।


// const programmer = { name: "Sophia", language: "JavaScript", experience: 5, specialty: "Frontend", tools: "React" };

// const {language, specialty, ...details} = programmer;

// console.log(details);


// একটা সংখ্যার array আছে। [10, 20, 3, 30, 300, 3000] এইটা থেকে প্রথম দুইটা উপাদান বাদে বাকিগুলা আলাদা আরেকটা array-এর মধ্যে রাখ। 

// const numbers = [10, 20, 3, 30, 300, 3000];

// const [first, second, ...others] = numbers;

// console.log(others);


// একটা function লেখ, যেটা দুইটা প্যারামিটার বাদে বাকিসব প্যারামিটারকে রেস্ট অপারেটর দিয়ে ধরে রাখবে। ফাংশনটি সেই বাকি প্যারামিটারগুলোর যোগফল রিটার্ন করবে।

// function sumOfRest(first, second, ...numbers){
//     let sum =  0;
//     for(const num of numbers){
//         sum = sum + num;
  
//     }
//     return sum;
// }

// console.log(sumOfRest(10, 20, 30, 40, 30, 30, 40, 30));

// show the result only not returning anything (below code)

// function sumOfRest(first, second, ...numbers){
//     let sum =  0;
//     for(const num of numbers){
//         sum = sum + num;
  
//     }
//     console.log(sum);
// }

// sumOfRest(10, 20, 30, 40, 30, 30, 40, 30);


// একটা ফাংশন লেখ, যে সব প্যারামিটারকে রেস্ট অপারেটর দিয়ে একটা array-তে রাখবে, তারপর আর্গুমেন্টগুলো যোগ করবে। ফাংশনটি array-এর উপাদানগুলোর গড় রিটার্ন করবে।

// function average([...rest]){
//     let total = 0;
//     for(const r of rest){
//         total = total + r;

//     }
//     return total / rest.length;
// }

// console.log(average([10, 15, 20, 35]));
