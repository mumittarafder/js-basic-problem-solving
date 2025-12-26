// একটা mobile নামে ভেরিয়েবল থাকবে। সেখানে brand-এর নাম থাকবে। ব্র্যান্ডের ওপর নির্ভর করে switch দিয়ে ডিফারেন্ট case-এ কনসোল লগ করবি কোন দেশ থেকে সেই ব্র্যান্ড এসেছে। ব্র্যান্ড Apple হলে USA, Samsung হলে Korea, Xiaomi হলে China, আর অন্য কিছু হলে Unknown Source লিখবি।

// let mobile = "Xaomi";

// switch(mobile){
//     case "Apple":
//         console.log("USA");
//         break;
//     case "Samsung":
//         console.log("Korea");
//         break;
//     case "Xaomi":
//         console.log("China");
//         break;
//     case "default":
//         console.log("unknown source");
//         break;
// };


// browser নামে একটা ভেরিয়েবল থাকবে। সেটার মান Chrome, Brave, Safari বা অন্য কিছু হতে পারে। কনসোল লগ করবে "Best for developers", যদি Chrome হয়, "Privacy focues", যদি Brave হয়, "Apple users' choice", যদি Safari হয়। অন্য কিছু হলে দেখাবে "Unsupported browser"। এইটা কিন্তু প্রথমে if-else দিয়ে করবি। তারপর switch দিয়ে করবি।


// let browser = "BRAVE";

// if(browser.toLowerCase() === "Chrome".toLowerCase().toLowerCase()){
//     console.log("best for developers");
// }
// else if(browser.toLowerCase() === "Brave".toLowerCase()){
//     console.log("privacy focused");
// }
// else if(browser.toLowerCase() === "Safari".toLowerCase()){
//     console.log("Apple users choice");
// }
// else{
//     console.log("Unknown browser");
// };



// let browser = "Chrome";

// switch(browser){
//     case "Chrome":
//         console.log("Best for developers");
//         break;
//     case "Brave":
//         console.log("Privacy focues");
//         break;
//     case "Safari":
//         console.log("Apple users' choice");
//         break;
//     default:
//         console.log("unknown browser");
// };


// এইবার paymentMethod নামে ভেরিয়েবল থাকবে। সেটার মান cash, credit, debit বা অন্য কিছু হতে পারে। paymentMethod অনুযায়ী কনসোল লগ করবি। cash হলে দেখাবি "Pay with cash", credit হলে দেখাবি "Pay with credit card", debit হলে দেখাবি "Pay with debit card", অন্য কিছু হলে দেখাবি "Invalid payment method"। এইটা switch দিয়ে করবি। 

// let paymentMethod = "sf";

// switch(paymentMethod){
//     case "cash":
//         console.log("Pay with cash");
//         break;
//     case "credit":
//         console.log("Pay with credit");
//         break;
//     case "debit":
//         console.log("Pay with debit card");
//         break;
//     default:
//         console.log("invalid payment method");
//         break;
// };


// একটা membership নামে ভেরিয়েবল থাকবে। সেখানে free, silver, gold বা platinum-এর মান থাকবে। membership অনুযায়ী দেখাবি ইউজারের পারমিশন। যেমন, free হলে "Access limited content", silver হলে "Access most content", gold হলে "Access premium content", platinum হলে "Full access"। এইটা শুধু if-else দিয়ে করবি। 

// let membership = "silver";

// switch(membership){
//     case "free":
//         console.log("Access limited content");
//         break;
//     case "silver":
//         console.log("Access most content");
//         break;
//     case "gold":
//         console.log("Full access");
//         break;
// };

// let membership = "gold";

// if(membership === "free"){
//     console.log("Access limited content");
// }
// else if(membership === "silver"){
//     console.log("Access most content");
// }
// else if(membership === "gold"){
//     console.log("Full Access");
// }
// else{
//     console.log("invalid payment method");
// };


// অনলাইনে কোন কিছু অর্ডার দিলে orderStatus থাকে। তাই এই orderStatus নামে ভেরিয়েবল থাকবে। সেটা pending, shipped, delivered বা cancelled হতে পারে। status অনুযায়ী কনসোল লগ করবি। যেমন, pending হলে "Your order is being processed", shipped হলে "Your order is on the way", delivered হলে "Your order has been delivered", cancelled হলে "Your order was cancelled".

// let orderStatus = "delivered";

// switch(orderStatus){
//     case "pending":
//         console.log("Your order is being processed");
//         break;
//     case "shipped":
//         console.log("Your order is on the way");
//         break;
//     case "delivered":
//         console.log("Your order has been delivered");
//         break;
//     case "calcelled":
//         console.log("Your order was cancelled");
//         break;
// };


// একটা grade নামে ভেরিয়েবল থাকবে। সেটার মান A, B, C, D বা F হতে পারে। গ্রেড অনুযায়ী দেখাবি ইউজারের ফলাফল। A হলে "Excellent", B হলে "Good", C হলে "Average", D হলে "Poor", F হলে "Fail"।

let grade = "F";

switch(grade){
    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("Good");
        break;
    case "C":
        console.log("Average");
        break;
    case "D":
        console.log("Poor");
        break;
    case "F":
        console.log("Fail");
        break;
};