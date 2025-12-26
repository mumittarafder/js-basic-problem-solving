// Optional chaining ----------------->

// const user = { name: 'Rahim', address: { city: 'Dhaka' } };
// console.log(user?.address?.city);
// console.log(user?.profile?.email);



// let x = null;-এর ক্ষেত্রে x ??= 75 ব্যবহার করলে আউটপুট কী হবে?

// let x = null;
// x = x ?? 75;

// console.log(x);



// Nullish Coalescing------------------->

// একটা product অবজেক্টে stock নামের প্রোপার্টি নাই; Nullish Coalescing দিয়ে stock-এর ডিফল্ট মান 0 সেট কর।

// const product = {
//     name: "xyz",

// };

// const getStock = product?.stock ?? 0;
// console.log(getStock);


// productDetails অবজেক্টে discount ভেরিয়েবলের মান falsy কোনো কিছু হলে সেটার মান 10 সেট করার কোড লেখ।

// const productDetails = {

// }

// const macObj = productDetails.discount ?? 10;
// console.log(macObj);


// Optional Chaining দিয়ে vehicle অবজেক্টে engine নামের প্রোপার্টি চেক কর এবং ডিফল্ট মান 'Engine info missing' যোগ কর।

// const vehicle = {

// }

// const vehicleObj = vehicle?.engine ?? "Engine info missing";
// console.log(vehicleObj);


// Optional Chaining দিয়ে restaurant অবজেক্টে menu নামে প্রোপার্টি রিড কর এবং সেটা না থাকলে 'Menu not available' রিটার্ন কর।

// const restaurant = {

// };
// const resObj = restaurant?.menu?? "Menu not available";
// console.log(resObj);


// profile অবজেক্টে social অবজেক্টে twitter নামের প্রোপার্টি চেক কর Optional Chaining দিয়ে। twitter না থাকলে 'Twitter handle not available' প্রিন্ট কর।

// const social = {

// };
// const checkSocial = social?.twitter??"Twitter handle not available";
// console.log(checkSocial);