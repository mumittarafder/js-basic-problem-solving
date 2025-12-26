// হোটেলের জন্য একটা ক্লাস বানিয়ে ফেল। যেখানে হোটেলের নাম, রুমসংখ্যা এবং রাতে থাকার খরচ থাকবে। তারপর getName মেথডকে কল করলে হোটেলের নাম রিটার্ন করবে। 

// class Hotel{
//     constructor(name, roomNumbers, cost){
//         this.name = name;
//         this.roomNumbers = roomNumbers;
//         this.cost = cost;
//     }

//     getName(){
//         return this.name;
//     }
// }
// const hotel1 = new Hotel("Hotel Maradona", 300, 1000);
// console.log(hotel1.getName());


// Employee ক্লাস বানিয়ে ফেল, যেখানে থাকবে কর্মীর নাম, পদ এবং বেতন। getSalary বললে তার স্যালারি (বেতন) কত, সেটা রিটার্ন করবে। 

// class Employee{
//     constructor(name, position, salary){
//         this.name = name;
//         this.position = position;
//         this.salary = salary;
//     }

//     getSalary(){
//         return this.salary;
//     }
// }

// const employee1 = new Employee("mr. X", "CRO", 1000000);
// console.log(employee1.getSalary());


// একটা ক্লাস লিখে ফেল, যেটার নাম দিবি Library। এইটার ভিতরে একটা প্রোপার্টি থাকবে books নামে, আর সেই প্রোপার্টির প্রাথমিক মান হবে একটা খালি অ্যারে। এরপর addBook নামে একটা মেথড লিখবি। সে প্যারামিটার হিসেবে একটা বইয়ের নাম নিবে। তারপর books প্রোপার্টিতে সেই বই যোগ করে দিবে। আরেকটা মেথড লিখবে hasBook নামে, সে একটা প্যারামিটার নিবে। প্যারামিটারে থাকবে বইয়ের নাম। সে গিয়ে চেক করবে, যে নাম দিয়ে বই খুজঁতেছস, সেই বই যদি books প্রোপার্টিতে থাকে, তাহলে সে true রিটার্ন করবে। আর না থাকলে সে false রিটার্ন করবে। 

// class Library {
//     constructor() {
//         this.books = [];
//     }

//     addBook(name) {
//         this.books.push(name);

//     }
//     hasBook(bookName) {
//         if (bookName.includes(this.books)) {
//             console.log("true");
//         }
//         else {
//             console.log("false");
//         }
//     }
// }

// const book1 = new Library();
// book1.addBook("1984");
// book1.hasBook("lsjdf");
// console.log(book1)



// এখন একটা ShoppingCart ক্লাস লিখে ফেল, যেখানে products নামে একটা প্রোপার্টি থাকবে, আর totalPrice নামে একটা প্রোপার্টি থাকবে। যখন এই ক্লাস থেকে অবজেক্ট বানাবি, তখন products হবে একটা খালি অ্যারে, আর totalPrice হবে 0। এরপর addToCart একটা মেথড হবে। এইটাকে কল করতে গেলে দুইটা প্যারামিটার লাগবে। একটা প্যারামিটারে থাকবে প্রোডাক্টের নাম, আরেকটা প্যারামিটার হবে প্রোডাক্টের দাম। আর এই addToCart-কে কল করলে সে প্রোডাক্টের নামকে products নামক প্রোপার্টিতে যোগ করে দিবে। আর প্রোডাক্টের দাম totalPrice নামক প্রোপার্টির আগের ভ্যালুর সাথে যোগ করে দিবে। সবার শেষে getTotalPrice নামে আরেকটা মেথড লিখে ফেল, যে টোটাল প্রাইস রিটার্ন করবে।

class ShoppingCart{
    constructor(){
        this.products = [];
        this.totalPrice = 0;
    }

    addToCart(name){
        this.products.push(name);
        return this.products;
    }
    getTotalPrice(price){
        this.totalPrice += price;
        return this.totalPrice;
    }
}
// const cart = new ShoppingCart ();
// cart.addToCart("mac");
// cart.addToCart("apple");
// cart.getTotalPrice(560);
// console.log(cart);
console.log(new ShoppingCart().addToCart("mac"));
console.log(new ShoppingCart().getTotalPrice(500));