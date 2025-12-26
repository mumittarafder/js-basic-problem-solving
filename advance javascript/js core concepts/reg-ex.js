// structure
//***    /parameter/modifier
// const newPattern = /apple/; // same
// const pattern = new RegExp("apple"); // same

// *** RegEx flags
// g – global, সব ম্যাচ ধরবে।
// i – case-insensitive, বড়-ছোটো হাতের ক্যারেক্টার একইভাবে ধরবে।

// const fruits = ["apple", "mango", "jackfruit", "lichi"];

// console.log(newPattern.test("apple"));


// .test() method 
// const sentence = "I have an apple.";
// const pattern = /apple/;
// console.log(pattern.test(sentence));


// const sentence2 = "I have an apple and another apple.";
// const newSentence2 = sentence2.replace(/apple/g, "banana");
// console.log(newSentence2);


// -----------------------------practise

// একটা বাক্যে "I bought an orange" লেখা আছে, এখন "orange"-কে "grape" দিয়ে পরিবর্তন কর।

// const sentence = "I bought an orange";
// const changeWords = sentence
// .replace(/orange/i,"grape")
// .replace(/an/i, "a");
// console.log(changeWords);


// "ana" শব্দটি "I like to have apple and banana" বাক্যে আছে কি না, চেক কর।

// const sentence = "I like to have apple and banana";
// const catchW = /ana/i;
// console.log(catchW.test(sentence));


// "I am eating apple. apple is good. apple helps me a lot." এখানে "apple" শব্দটি পুরো টেক্সটের মধ্যে সব জায়গায় "JavaScript" দিয়ে পরিবর্তন কর। g ফ্ল্যাগের মাধ্যমে পুরো টেক্সটের সব চেইঞ্জ কর।

// const sentence = "I am eating Apple. apple is good. apple helps me a lot.";
// const newSentence = sentence.replace(/apple/gi, "Javascript");
// console.log(newSentence);