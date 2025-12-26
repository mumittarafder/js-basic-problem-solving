// const orderFood = new Promise((resolve, reject) => {
//     const foodReady = true;

//     if (foodReady) {
//         resolve("Food is ready!");
//     } else {
//         reject("Baap er hotel bondo.");
//     }
// });

// orderFood
//     .then((message) => {
//         console.log(message);
//     })
//     .catch((error) => {
//         console.log(error);
//     });




// const getUsers = new Promise((resolve, reject) => {
//     const usersAvailable = true;
//     const users = ["John", "Alice", "Bob", "Charlie"];

//     if (usersAvailable) {
//         resolve(users);
//     } else {
//         reject("No user data available.");
//     }
// });

// getUsers
//     .then((user) => {
//         console.log(user);
//     })
//     .catch((error) => {
//         console.log(error);
//     });



// একটা প্রমিজ লিখে ফেল। এই প্রমিজ যখন resolve করবে, তখন রিটার্ন হিসেবে একটা অ্যারে পাবে, সেখানে অনেকগুলা ইউজারের নাম থাকবে। আর যদি reject করে, তখন রিটার্ন করে, কোন ইউজারের ডাটা নাই। 



// const userPromise = new Promise((resolve, reject) => {

//     let userAvailable = false;
//     const users = ["karim", "rahiim", "jarim", "sahiim", "zarim", "kahiim"];

//     if (userAvailable) {
//         resolve(users);
//     }
//     else {
//         reject("No user data available");
//     }
// });


// userPromise
//     .then((users) => {
//         console.log(users);
//     })

//     .catch((error) => {
//         console.log(error);
//     });



// তুই একটা পেমেন্ট প্রসেস করার প্রমিজ বানা। সেখানে amount নামে একটা ভেরিয়েবল থাকবে। এই ভেরিয়েবলের মান পজিটিভ হলে (0 এর বেশি হলে) প্রমিজ সফলভাবে প্রসেস হবে। আর যদি এমাউন্টের মান 0 বা তার কম হলে প্রমিজ reject হবে।

// const paymentProcess = new Promise((resolve, reject) => {
//     let amount = 0;
//     // let payment = true;


//     if(amount > 0){
//         resolve(amount + " taka paid successfully");
//     }
//     else{
//         reject("not enough balance");
//     }
// });

// paymentProcess
//             // ------> callback functions passed into paymentProcess function

//     .then((message) => {
//         console.log(message)
//     })
//     .catch((error) => {
//         console.log(error)
//     })



// এখন sendEmail নামে একটা ফাংশন বানিয়ে ফেল। সেই ফাংশনের ভিতরে একটা প্রমিজ বানিয়ে ফেলবি এবং সেই প্রমিজকে রিটার্ন করবি। এই ফাংশন একটা প্যারামিটার নিবে। প্যারামিটার হিসেবে একটা ই-মেইল নিবি এবং প্রমিজের ওপরে সেই ফাংশনের ভিতরে validEmail-এর একটা অ্যারে থাকবে। যে ই-মেইল প্যারামিটার হিসেবে পাঠানো হয়েছে, সেটা যদি validEmail-এর অ্যারের মধ্যে থাকে, তাহলে প্রমিজ resolve করে বলে দিবে, Email from Nigerian prince। আর যদি ইমেইল এড্রেস validEmail-এর মধ্যে না পায়, তাহলে বলে দিবে, Lets Dance in the spam folder।


// const sendEmail = new Promise((resolve, reject) => {
//     validEmail = ["jksfkle@gmail.com"];

//     if(validEmail.every(item => (typeof item === 'string'))){
//         resolve("Email from Nigerian prince");
//     }
//     else{
//         reject("Lets Dance in the spam folder");
//     }
// });

// sendEmail

//     .then((message) => {
//         console.log(message);
//     })
//     .catch((error) => {
//         console.log(error);
//     });


// Another way of writing this if else condition with arrow function

// const sendEmail = new Promise((resolve, reject) => {
//     validEmail = ["jksfkle@gmail.com"];

//     if (validEmail.every(item => {return typeof item === 'string' && item.includes('@')})) {
//         resolve("Email from Nigerian prince");
//     }
//     else {
//         reject("Lets Dance in the spam folder");
//     }
// });

// sendEmail

//     .then((message) => {
//         console.log(message);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

