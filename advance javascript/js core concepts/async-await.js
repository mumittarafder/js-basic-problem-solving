// Usecase

// async/await ব্যবহার করা হয়:
// Asynchronous operations (যেমন API call, file read, database query) সহজ ও readableভাবে handle করার জন্য।
// Promise chain (.then().catch()) এর জটিলতা কমানোর জন্য।
// Error handling সহজ করার জন্য (try/catch block এর মাধ্যমে)।



// fetch('https://jsonplaceholder.typicode.com/users/1')
//     .then(response => response.json())
//     .then(data => {
//         console.log(data);
//     })
//     .catch(error => {
//         console.error('Error:', error.message);
//     });


// async function fetchData() {
//     try {
//         const url = 'https://jsonplaceholder.typicode.com/users/1';
//         const response = await fetch(url);
//         const data = await response.json();
//         console.log(data);
//     }
//     catch (error) {
//         console.error('Error:', error.message);
//     }
// }

// fetchData();





// Practise --------------->

// একটি async ফাংশন লিখে ফেল, আর এইটার নাম দিবি fetchUser। এই ফাংশনের ভিতরে এই url লিংক 'https://jsonplaceholder.typicode.com/users/2' থেকে ডাটা লোড করে ডাটাকে console লগ করবি। এ ছাড়া অবশ্যই try-catch ইউজ করবি। 


// async function fetchUser() {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users/2');
//         const data = await response.json();
//         console.log(data);
//     }
//     catch(error){
//         console.error('Error: ', error.message);
//     }
// }
// fetchUser()





// Callback hell বা Pyramid of Doom কী জিনিস? এইটা কখন হয়, আর এর সমাধান কী?


// একটার পর একটা অ্যাসিনক্রোনাস কাজ করতে গেলে একটার ভিতরে একটা কলব্যাক ফাংশন লিখতে হয়। তখন দেখতে জিনিসটা সাইড থেকে পিরামিডের মতো হয় এবং এই রকম কোড পড়া, বুঝা, এডিট করা, ম্যানেজ করা অনেক কঠিন হয়ে যায়। তখন এইটাকে বলে কলব্যাক হেল। সেই রকম একটা উদাহরণ দেখে ফেল। 

// কাহিনি এমন হচ্ছে, প্রথমে ইউজারের ডাটা লোড করবে। ইউজার পেলে সেই ইউজারের আইডি দিয়ে তার সব পোস্টের ডাটা লোড করবে। তারপর তার সব পোস্ট পেলে প্রথম পোস্টের comments-এর ডাটা লোড করবে কমেন্ট আইডি দিয়ে। এইভাবে একটা পর একটা কলব্যাক দিয়ে দিয়ে ডাটা লোড করতে গেলে একটা কলব্যাক হেল হয়ে দাঁড়ায়। 

// pseudo code will (below code)not run because fetch() আসলে একটা Promise-based function, যেটা callback function নেয় না।

// sample pseudo code. Will not run properly

// fetch('user-url', (user) => {
//     user.json((user) => {
//         fetch(`post-url?userId=${user.id}`, (post) => {
//             post.json((posts) => {
//                 fetch(`c-url?postId=${posts[0].id}`, (cmnts) => {
//                     comments.json((cmnts) => {
//                         // Do something with likes
//                     });
//                 });
//             });
//         });
//     });
// });


// 'https://jsonplaceholder.typicode.com/posts?userId=1' থেকে তার সব পোস্ট লোড কর। দুইভাবে কর। প্রথমবার callback স্টাইলে আর পরেরবার async-await দিয়ে।

// fetch('https://jsonplaceholder.typicode.com/posts?userId=1', (user) => {
//     user.json((user) => {
//         fetch(`post-url?userId=${user.id}`, (post) => {
//             post.json((posts) => {
//                 fetch(`c-url?postId=${posts[0].id}`, (cmnts) => {
//                     comments.json((cmnts) => {
//                         // do somethings with cmnts.
//                     })
//                 })
//             })
//         })
//     })
// });


// async function getPost(){
//     try{
//         const url = 'https://jsonplaceholder.typicode.com/posts?userId=1';
//         const getUrl = await fetch(url);
//         const data = await getUrl.json();
//         console.log(data);
//     }
//     catch(error){
//         console.error(error.message);
//     }
// };
// getPost()



// async-await দিয়ে একটা ফাংশন লিখ, যা 'https://jsonplaceholder.typicode.com/comments' থেকে কমেন্ট লোড করবে। অবশ্যই try-catch-finally ইউজ করবি এবং finally-তে একটা console.log দে, 'Request completed!'.।

// async function getComment(){
//     try{
//         const url = ('https://jsonplaceholder.typicode.com/comments');
//         const getUrl = await fetch(url);
//         const data = await getUrl.json();
//         console.log(data);

//         // data.forEach(comment => {   
//         //     console.log(comment.body);  // only show the body texts.
//         // })
//     }
//     catch(error){
//         console.error(error.message);
//     }
//     finally{
//         console.log("Request completed!");
//     }
// }
// getComment()


// Async-await দিয়ে এমন একটা ফাংশন লিখ, যেটা ইউজার ID প্যারামিটার হিসেবে নিবে। তারপর 'https://jsonplaceholder.typicode.com/users/ID' থেকে সেই ইউজারের ডাটা লোড করবে। ইউআরএলের মধ্যে লাস্টে টেমপ্লেট স্ট্রিং দিয়ে প্যারামিটার হিসেবে যেই ID দিবি, সেটা ডায়নামিকভাবে বসিয়ে দিবি। কোনো এরর হলে সেটাকে try-catch দিয়ে হ্যান্ডল করবি।


// async function getUserId(){
//     try{
//         const url = 'https://jsonplaceholder.typicode.com/users/';
//         const getUrl = await fetch(url);
//         const data = await getUrl.json();
//         console.log(data);

//     }
//     catch(error){
//         console.error(error.message);
//     }
// };
// getUserId()

// async function getUserId(userId){
//     try{
//         const url = `https://jsonplaceholder.typicode.com/users/${userId}`;
//         const getUrl = await fetch(url);
//         const data = await getUrl.json();
//         console.log(data);

//         if(!Response.ok){
//             throw new Error(`User not found. Status: ${userId}`);
//         }

//     }
//     catch(error){
//         console.error(error.message);
//     }
// };
// getUserId(100)