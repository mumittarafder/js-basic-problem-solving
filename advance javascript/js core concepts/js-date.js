// const now = new Date();
// console.log(now);

// const now = new Date(2025, 5, 13, 18, 30, 0);  // in JS months start from 0 like 0 = January, but days starts from 1.
// console.log(now);


// const date1 = new Date("1994-05-04");
// const date2 = new Date("2025-05-12");
// const diffInMiliSeconds = date2 - date1;
// const diffInDays = diffInMiliSeconds / (1000 * 60 * 60 * 24);

// console.log(` Mumit's age is ${diffInDays} days`)
// // console.log(` Toufa's age is ${diffInDays} days`)


// setFullYear ব্যবহার করে একটি Date অবজেক্টের বছর 2040 সেট কর।

// const date = new Date();

// console.log(date.toString());
// console.log(date.toLocaleString());

// console.log(new Date().toLocaleString());


// getDay ব্যবহার করে 2029-02-16 তারিখের সপ্তাহের দিন এবং সে দিনের নাম বের কর।

// const date1 = new Date("1994-05-04");
// const dayName = date1.toLocaleDateString("bn-BD", {weekday: "long"});
// const dayNameEn = date1.toLocaleDateString("en-EN", {weekday: "long"});
// console.log(` Mumit's birthday day name is ${dayName}`);
// console.log(` Mumit's birthday day name is ${dayNameEn}`);

let newYear = new Date();
// newYear = 2024; 
console.log(newYear);
console.log(newYear.getFullYear());