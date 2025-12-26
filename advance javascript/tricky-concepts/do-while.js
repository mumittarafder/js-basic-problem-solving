// items নামে একটি ভেরিয়েবল থাকবে, যার মান 3। do...while ব্যবহার কর। আর লুপের শর্ত হবে যতক্ষণ items 5-এর বেশি ততক্ষণ লুপ চলবে। লুপের ভিতরে items এর মান কনসোল লগ করে দেখ কোন আউটপুট পাওয়া যায় কিনা। 

// let items = 3;

// do{
//     console.log(items);
//     items++;
// }while(items <= 5);


// এইবার attempts নামে একটা ভেরিয়েবল থাকবে। চেক করবি, এই attempts-এর মান 10-এর নিচে কি না। যদি 10-এর কম হয়, তাহলে do...while লুপ চলবে। এর লুপের ভিতরে attempts-এর মান এক এক করে বাড়বে। আর তুই যখন শুরু করবি, তখন attempts ভেরিয়েবলের প্রাথমিক মান 12 । 

// let attempts = 12;

// do{
//     console.log(attempts);
//     attempts++;
// }while(attempts < 10);


// name নামে ভেরিয়েবল থাকবে, যার মান হবে "John"। এরপর do...while লুপ চালাবি। লুপের ভিতরে প্রত্যেকবার name-এর পিছনে n যোগ করবি। আর লুপের শর্তে চেক করবি, name-এর length এর মান 10-এর কম কি না। কম হলে লুপ চলতে থাকবে। 

let name = "john";

do{
    console.log(name);
    name += "n";
}while(name.length < 10);