// console.log(!!"hello"); // true // anything inside a quotation/string is true
// console.log(!!42); // true // any number other than 0 is true
// console.log(!!{}); // true // an empty object is true
// console.log(!![]); // true // an empty array is true
// console.log(!!""); // false // an empty string is false
// console.log(!!0); // false // 0 is false
// console.log(!!null); // false // null is false
// console.log(!!undefined); // false // undefined is false
// console.log(!!NaN); // false // Nan is false
// console.log('false'); // false // false is falsy


// ✔️ Truthy values:
// If the condition evaluates to a truthy value (something that is considered "true" in a boolean context), the if block runs.

// ❌ Falsy values:
// If the condition evaluates to a falsy value, the else block runs.





//***** */ use !! double not to check if a value is truthy or falsy.

// const value = "";
// if (!!value) {
// console.log("Truthy");
// } else {
// console.log("Falsy");
// }


// একটা if কন্ডিশনের মধ্যে 'false' লিখে চেক কর। 'false' কি সত্য টাইপের ভ্যালু হিসেবে আচরণ করে, নাকি করে না।

if({}){
    console.log("truthy");
}
else{
    console.log("falsy");
};

if(""){
    console.log("truthy");
}
else{
    console.log("falsy");
};

if([]){
    console.log("truthy");
}
else{
    console.log("falsy");
};

if('false'){
    console.log("truthy");
}
else{
    console.log("falsy");
};

if(false){
    console.log("truthy");
}
else{
    console.log("falsy");
};

if(0){
    console.log("truthy");
}

else {
    console.log("falsy");
};


