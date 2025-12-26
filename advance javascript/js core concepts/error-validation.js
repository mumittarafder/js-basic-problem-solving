// একটা ফাংশন বানা, যা নামের প্রথম অক্ষর রিটার্ন করবে। ইনপুট যদি string না হয়, তখন validation ম্যাসেজ দিবে।


// function firstLetter (letters){
    
//     for(const letter of letters){
//         if(letters !== 'number'){
//         console.log(letter[0]);
//     }
//     }
// }

// firstLetter(["Mohammad", "Abdul", "Mumit", "Tarafder"]);


// একটা ফাংশন লিখ array-এর শেষ উপাদান দিবে। ইনপুট array না হলে ওয়ার্নিং ম্যাসেজ দিবে।



// function getArr (text){
//     console.log(text[text.length - 1]);
// }

// getArr(["abc","jghfg","ghj","absdfc","fsd","absdfdc"]);


// rectangle-এর area বের করার getArea ফাংশন বানা, যেখানে length আর width নাম্বার না হলে validation ম্যাসেজ দিবে। এরিয়া বের করার জন্য length আর width গুণ করে দিলেই হবে। 


function getArea(width,height){
    if(!isNaN(width) && !isNaN(height)){
        let rectangle = width * height;
        console.log(rectangle);
    }
}
getArea(10, 10);