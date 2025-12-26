// | Method      | Works On      | Modifies Original? | Description                 |
// | ----------- | ------------- | ------------------ | --------------------------- |
// | .split()  | String        | ❌ No               | String → Array              |
// | .join()   | Array         | ❌ No               | Array → String              |
// | .splice() | Array         | ✅ Yes              | Add/Remove/Replace in Array |
// | .slice()  | Array, String | ❌ No               | Copy part of Array/String   |







// তোর একগাদা বন্ধুর নাম তোকে একটা স্ট্রিং আকারে দিছে "Raju,Rana,Hasan,Kabir,Mahi"। এদের নামগুলো আলাদা বের করে একটা অ্যারে বানিয়ে ফেল। 

// const names = ["Raju,Rana,Hasan,Kabir,Mahi"];

// const individualNames = names.splice(",");
// console.log(individualNames);


// তুই একটা অ্যারের মধ্যে তোর বন্ধুদের নাম লিখেছিস। এবার নামগুলো একটা স্ট্রিং আকারে বের করবি, আর প্রতিটা নামের মাঝে কমা(“,”) থাকবে।

// const friends = ["rahim", "karim", "jamal kodu", "kamal kodu"];

// const newFriends = friends.join(" , ");
// console.log(newFriends);


// ********************* "function if else while" এই স্ট্রিংটাকে স্পেস দিয়ে ভাগ করে প্রতিটা কি-ওয়ার্ড আলাদা করে অ্যারেতে রাখ।

// const friends = ["rahim", "karim", "jamal kodu", "kamal kodu"];



// function newFriends(friends){
//     let found = false;   // intially the value of found = false.
//     for(i = 0; i < friends.length; i++){
       
       
//         if(isNaN(friends[i])){
//             console.log(friends[i]);
//             found = true; // if the it is a string run this code and update gotIt = true;
//         }

//     }
//     if(!found){  // if gotIt = false run this code
//         console.log("no friends found");
//     }

// }
// newFriends(["rahim", "karim", "jamal kodu", "kamal kodu"]);



// function newFriends(friends){
//     let gotIt = false; // intially the value of gotIt = false.
//     for(i = 0; i < friends.length; i++){
       
       
//         if(isNaN(friends[i])){
//             console.log(friends[i]);
//             console.log("true");
//             gotIt = true; // if the it is a string run this code and update gotIt = true;
//         }

//     }
//     if(!gotIt){   // if gotIt = false run this code
//         console.log("no friends found");
//     }

// }
// newFriends(["rahim", "karim", "jamal kodu", "kamal kodu"]);




// একটি অ্যারে আছে languages=["JavaScript", "Python", "Java"]। এই অ্যারের প্রতিটা ভাষার নামকে একটি স্ট্রিং বানিয়ে প্রতিটার মাঝে সেমিকোলন যোগ কর।

// const languages=["JavaScript", "Python", "Java"];

// console.log(languages.join(": "));



// একটি স্ট্রিং দেওয়া আছে "for,while,for-in,for-of,do-while"। এই স্ট্রিং থেকে লুপগুলোর নাম আলাদা করার জন্য split ব্যবহার কর।


// const loopNames = "for,while,for-in,for-of,do-while";

// console.log(loopNames.split(','));



// ***example code 
// const realFriend = ['Rahim', ' kahim', ' dahim', ' lahim', ' fahim', ' sahim'];
// console.log(realFriend.join('|'));



// const str1 = "push"; const str2= "pop"; const str3 = "shift"; const str4 = "unshift" এই এই স্ট্রিংগুলাকে জোড়া দিয়ে একটা স্ট্রিং বানিয়ে ফেল। concat ইউজ করে।

// const str1 = "push"; 
// const str2= "pop"; 
// const str3 = "shift"; 
// const str4 = "unshift";

// const newStr = str2.concat(" ", str2, " ", str3, " ", str4);
// console.log(newStr);



// একটা স্ট্রিং দেওয়া আছে " console log debug "। এই স্ট্রিং থেকে শুরুর এবং শেষের ফাঁকা জায়গা রিমুভ করে ফেল।


// const debugStr = " console log debug ";

// console.log(debugStr);
// console.log(debugStr.trim());


// "Hello JavaScript Developers" এই স্ট্রিং থেকে "JavaScript" অংশটা বের কর।

// const sentenceN = "Hello JavaScript Developers";

// console.log(sentenceN.slice(6, 17));
// console.log(sentenceN.substring(6, 17));



// একটা স্ট্রিং আছে "Code more learn more"। স্ট্রিংটা থেকে "learn" অংশটা substring দিয়ে বের কর।

// const newStr = "Code more learn more";

// const subStr = newStr.substring(10, 16)
// console.log(subStr);