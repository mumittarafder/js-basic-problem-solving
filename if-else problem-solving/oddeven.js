// একটি অ্যারের জোড়সংখ্যাগুলোর গড় বা এভারেজ বের করার একটা ফাংশন লিখ এবং বিভিন্ন মান দিয়ে সেই ফাংশনকে চেক করবি, ঠিক রেজাল্ট দিচ্ছে কি না।

// function oddEven(numbers){
//     let sum = 0;
//     for(const num of numbers){
//         if(num % 2 === 0){
//             sum += num;
//         }        
//     }
//     console.log(sum);
// }
// oddEven([3,5,6,8,2]);



// একটা অ্যারের বিজোড় সংখ্যাগুলাকে 2 দিয়ে গুণ করে একটি নতুন অ্যারে বানিয়ে নতুন অ্যারে রিটার্ন কর।


// function oddN(numbers){
//     let sum = 0;
//     for(const n of numbers){
//         if(n % 2 == 1){
//             sum = n * 2;
//         }
//         console.log([sum]);
//     }
// }
// oddN([3, 5, 5]);






// function oddN(numbers){
//     let sum = [ ];
//     for(const n of numbers){
//         if(n % 2 !== 0){
//             sum.push(n * 2);
//         }
//         // console.log([sum]);
//     }
//     return sum;
// }
// console.log(oddN([3, 5, 5]));


// function oddN(numbers){
//     let sum = [ ];
//     for(const n of numbers){
//         if(n % 2 !== 0){
//             sum.unshift(n * 2);
//         }
//         // console.log([sum]);
//     }
//     return sum;
// }
// console.log(oddN([3, 5, 5]));



// একটি অ্যারেতে যদি বিজোড়সংখ্যা না থাকে, তবে "No odd numbers found" দেখানোর ব্যবস্থা কর। আর যদি বিজোড়সংখ্যা থাকে, তাহলে "Odd numbers found" রিটার্ন কর।

// also correct but only for the first iteration


// function findOdd(numbers){
//    
//    for(const num of numbers){
//     if(num % 2 == 0){
//         return 'No odd numbers found';
//     }
//     return 'Odd numbers found';
//    }
   
// }

// console.log(findOdd([10,3,5]));




// correct code 

// function findOdd(numbers){

//    let caughtOdd = false;   // flag varibale to track the result or output

//    for(const num of numbers){
//     if(num % 2 !== 0){
//         caughtOdd = true;
//     }
    
//    }

//    if(caughtOdd){
//     return 'found odd number';
//    }
//    else{
//     return 'no odd';
//    }
   
// }

// console.log(findOdd([10, 12, 14, 44, 22, 12, 34,3]));



// create a pyramid

// let sum = ' ';
// for(i = 0; i < 7; i++){
//     sum = sum + '#';
//     console.log(sum);
// }


// একটি অ্যারেতে বিজোড়সংখ্যাগুলোর গড় বের করে দশমিকের পরে দুই ঘর পর্যন্ত মান রিটার্ন কর। 


// function averageOdd(numbers){
//     let sum = 0;
//     let count = 0; 
    
//     for(const num of numbers){
//        if(num % 2 !== 0){
//         sum = num + sum;
//         count++;
//        }

//     }

//     if(count > 0){
//         const averageN = sum / count;
//         console.log(averageN.toFixed(2));
//     }
      
// }

// (averageOdd([9,9]));


// অ্যারেতে প্রতিটি বিজোড় সংখ্যা থেকে 1 বিয়োগ করে একটি নতুন অ্যারে বানিয়ে ফেল।


// function oddNumbers(numbers){
    
//     // let minus = 0;
//     let oddArr = [];
//     for(const num of numbers){
//         if(num % 2 !== 0){
//             let minus = num - 1;
//             oddArr.push(minus);
//         }
//     }
//     console.log(oddArr);
// }


// oddNumbers([3,7]);