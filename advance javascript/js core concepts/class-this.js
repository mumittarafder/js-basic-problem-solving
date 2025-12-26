// ক্লাস আর অবজেক্টের মধ্যে ডিফারেন্স কী?

// Class
// Class is  a blueprint or guideline for creating object not a real object.

// Object 
// Object is a real world instance. create from class.


// ক্লাস ইনস্ট্যান্স বলতে কী বুঝায়?

// Class instance is the real object created from "Class".

// ক্লাস (Class) = খালি ফরম বা ডিজাইন (blueprint)
// ইনস্ট্যান্স (instance) = সেই ডিজাইন ফলো করে বানানো বাস্তব বস্তু (অবজেক্ট)


// Vehicle নামে একটা class লিখ, সেখানে constructor-এর মধ্যে brand, model এবং price প্রোপার্টি রাখ। Vehicle ক্লাস থেকে দুইটা instance বানা, একটা BMW X5, যেখানে ব্র্যান্ড BMW, মডেল X5 আর price তুই তোর ইচ্ছামতো কোনো একটা দাম বসিয়ে দে। আরেকটা গাড়ির জন্য ব্র্যান্ড Tesla, মডেল Model 3 আর price 40000 ।


// class vehicle{
//     constructor(brand, model, price){
//         this.brand = brand;
//         this.model = model;
//         this.price = price;
//     }
// }

// const instance1 = new vehicle('BMW', 'X5', 50000);
// // const instance2 = new vehicle('Tesla', 'model 3', 40000);

// console.log(new vehicle('Tesla', 'model 3', 40000));
// console.log(instance1);


// Worker নামে একটা class বানিয়ে সেখানে id, name আর hoursWorked নামে প্রোপার্টি যোগ কর। তারপর নতুন worker বানা, যার id হবে 101, name হবে Tom Cruise আর hoursWorked হবে 40।

// class worker{
//     constructor(id, name, hoursWorked){
//         this.id = id;
//         this.name = name;
//         this.hoursWorked = hoursWorked;
//     }
// }

// console.log(new worker(101, "Tom Cruise", 40));


// Library নামে একটা class বানা, যেখানে constructor-এর মধ্যে তিনটা প্রোপার্টি থাকবে name, books, আর location। তারপর নতুন একটা library বানা, যার নাম Central Library, books 10000 আর location Dhaka। এরপর instanceOf দিয়ে চেক কর তোর বানানো অবজেক্টটা Library ক্লাসের ইন্সটান্স কি না।

// class Library{
//     constructor(name, books, location){
//         this.name = name;
//         this.books = books;
//         this.location = location;
//     }
// }

// console.log(new Library("Central Library", "10000", "Dhaka"))


// Classroom নামে একটা class বানা, যেখানে students নামে একটা প্রোপার্টি থাকবে, যা শুরুতে খালি array হবে। constructor-এর মধ্যে section আর teacher প্রোপার্টি রাখ। তারপর Classroom থেকে একটা instance বানা, যার section হবে A আর teacher হবে Mr. Plumber ।

// class Classroom{
//     constructor(section, teacher){
//         this.students = [50];
//         this.section = "A";
//         this.teacher = "Mr. Plumber";
//     }
// }

// console.log(new Classroom());


// Product নামে একটা class বানা, যেখানে constructor-এর মধ্যে name, category আর stock থাকবে। তারপর নতুন একটা product বানা, যার নাম হবে Mobile, category হবে Electronics আর stock হবে 50।

// class Product{
//     constructor(name, category, stock){
//         this.name = name;
//         this.category = category;
//         this.stock = stock;
//     }
// }
// console.log(new Product("Mobile", "Electronics", 50));


// Product নামে একটা class বানা, যেখানে constructor-এর মধ্যে name, category আর stock থাকবে। তারপর নতুন একটা product বানা, যার নাম হবে Mobile, category হবে Electronics আর stock হবে 50। যদি অবজেক্ট বানানোর সময় কেউ stock প্রোপার্টির মান না দেয়, তাহলে stock-এর ডিফল্ট মান 0 দিয়ে দিবি। 

// class Product{
//     constructor(name, category, stock){
//         this.name = name;
//         this.category = category;
//         this.stock = stock?? 0;
//     }
// }
// console.log(new Product("Mobile", "Electronics"));

