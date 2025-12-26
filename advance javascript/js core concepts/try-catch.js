// একটা কোড লিখ, যেখানে JSON.parse ব্যবহার করে ডাটা পার্স করার চেষ্টা করবি। ধর, JSON ডাটা হলো {product: 'Date', price: 450}। তবে সার্ভার কোনো সময় ভুল ডাটা পাঠাতে পারে, যেমন “Data corrupted” লিখে স্ট্রিং ডাটা পাঠিয়ে দিল। যদি এরর হয়, সেটা catch ব্লকে হ্যান্ডেল করবি এবং কনসোলে ম্যাসেজ দিবি "Invalid JSON format"।

// const jsonData = '{ "product": "Date", "price": 450 }';  // right way of writing json string all withiin quotation.

// try{} // code that might have bug
// catch{} // what error message to show
// finally{} // this block of code will always run but not mandatory to write this.


// try{
//     const jsonData = { "product": "Date", "price": 450 };
//     const jsonParseData = JSON.parse(jsonData);

// }
// catch(error){
//     console.log(error.message);
// };


// validateInput নামে একটা ফাংশন বানা, যেটা ইউজারের ইনপুট চেক করবে। ইনপুট হতে হবে email address (যেমন test@example.com)। ইনপুট ই-মেইলে যদি @ চিহ্ন না থাকে, তাহলে custom error দেখাবে "Invalid email format"।

// function validateInput(email){
//     try{
//         if(!email.includes('@')){
//             throw new Error("invalid email address");
//         }
//         console.log("valid email address");
//     }
//     catch(error){
//         console.error('Custom Error:', error.message);
//     }
// };

// validateInput("flsjdfl@gmail.com")



// JSON.parse ব্যবহার করে এমন একটা কোড ব্লক লিখে ফেল, যেখানে try ব্লকে ধর {role: 'CEO', weeklyHours: 1000} ডাটা আসছে। যদি ডাটা পার্স করতে পারিস এবং এরর খায়। যেটাই হোক না কেন, কনসোলে দেখাবি "Week is over"।

// // const jsonData = '{"role": "CEO", "weeklyHours": 1000}';
// const jsonData = {role: 'CEO', weeklyHours: 1000};

// try{
//     const parseData = JSON.parse(jsonData);
//     console.log('Parse data:', parseData);
// }
// catch(error){
//     console.error('custom error: ', error.message);
// }
// finally{
//     console.log("week is over");
// };


// stringOnlyParser ফাংশনে চেক কর। ইনপুট null বা empty string বা undefined হলে বলবি "Input must be a String."।

// function stringOnlyParser(something){
//     try{
//         if(something === null || something === "" || something === undefined){
//         throw new Error("Input must be a String");
//     }
//     console.log("valid input");
//     }
//     catch(error){
//         console.error('custom error: ', error.message);
//     }
// };

// stringOnlyParser("");


// try-catch-finally ব্যবহার করে এমন একটা কোড বানা, যেখানে ইউজারের একাউন্ট ডিলিট করার সিমুলেশন হবে। try ব্লকে বলবি "Deleting account", catch ব্লকে বলবি "Failed to delete account", আর finally ব্লকে বলবি "Account deletion attempt finished"।




// try {
//     let accountDelete = true;
//     if (accountDelete) {
//         console.log("Deleting account");
//     }
//     else {
//         throw new Error("Failed to delete account");
//     };
// }
// catch (error) {
//     console.error('custom error: ', error.message);
// }
// finally {
//     console.log("Account deletion attempt finished");
// };


// find valid json

// const data = `{ "name": "Rahim", "age": 25 }`; // JSON string

// try {
//     const parsedData = JSON.parse(data);
//     console.log("✅ Valid JSON:", parsedData);
// } catch (error) {
//     console.error("❌ Invalid JSON:", error.message);
// }


// find invalid json

// const badData = `{ name: "Rahim", age: 25 }`; // name এর চারপাশে কোটেশন নেই

// try {
//     const parsedBadData = JSON.parse(badData);
//     console.log(parsedBadData);
// } catch (error) {
//     console.error("❌ Invalid JSON:", error.message);
// }
