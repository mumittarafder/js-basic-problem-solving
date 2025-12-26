
// Object ---> Usage: Directly used in JavaScript code.
// // JSON ---> Usage: Usage: Used for data exchange (e.g., between server and client).

// Object → JSON String
// const jsonStr = JSON.stringify(user);

// JSON String → Object
// const obj = JSON.parse(jsonStr);


// একটা অবজেক্ট বানা, যেখানে একটা user থাকবে। user-এর মধ্যে name, email, address, এবং একটা order history থাকবে। সেই order history-তে অন্তত তিনটা প্রোডাক্ট থাকবে। JSON.stringify দিয়ে পুরা অবজেক্টটাকে JSON স্ট্রিংয়ে কনভার্ট কর।

// const shop = {
//     name: "Mohammad",
//     email: "lsffdjks@gmail.com",
//     address: "Kilo, Espoo, Helsniki",
//     "order-history": {
//         order1: "nature-book",
//         order2: "cooking-book",
//         order3: "psychology-book",
//     },
// };

// const serverData = JSON.stringify(shop);
// console.log(serverData)


// shopping cart অবজেক্ট বানা, যার মধ্যে products (array of products), total price (সবগুলা প্রোডাক্টের টোটাল প্রাইস) এবং user details (name, id, contact) থাকবে। এরপর এটাকে JSON স্ট্রিংয়ে কনভার্ট কর।

// const shoppingCart = products = [
//     {
//         productName: "Mango",
//         totalPrice: 400,
//         name: "Mohammad",
//         id: 4001,
//         contact: +35839840293
//     },
//     {
//         productName: "Orange",
//         totalPrice: 401,
//         name: "Tarik",
//         id: 4002,
//         contact: +358394923
//     },
//     {
//         productName: "Lemon",
//         totalPrice: 402,
//         name: "Malik",
//         id: 4003,
//         contact: +35835346534
//     },
//     {
//         productName: "Melon",
//         totalPrice: 404,
//         name: "Maroon",
//         id: 4005,
//         contact: +3583234532
//     },
// ];

// const jsonShop = JSON.stringify(shoppingCart);
// console.log(jsonShop);



// একটি weather অবজেক্ট বানা, যার মধ্যে city, temperature, humidity এবং forecast (array) থাকবে। forecast array-তে অন্তত 7 দিনের সম্ভাব্য টেম্পারেচার থাকবে। এটাকে জেশনে কনভার্ট কর।

// const weather = {
//     city: "Helsinki",
//     temperature: 30,
//     humidity: 49,
//     forecast:[
//         {
//             Monday: 25,
//             Tuesday: 22,
//             Wednesday: 21,
//             Thursday: 19,
//             Friday: 26,
//             Saturday: 39,
//             Sunday: 13,

//         },
//         {
//             noday: 25,
//             Tuesday: 22,
//             Wednesday: 21,
//             Thursday: 19,
//             Friday: 26,
//             Saturday: 39,
//             Sunday: 13,

//         },
//     ],
// };

// const jsonWeather = JSON.stringify(weather);
// console.log(jsonWeather);

// console.log(weather.forecast[1])


// সিনেমার জন্য movie-এর ডিটেইল থাকবে। যেমন title, release year, actors এবং ratings। actors একটি array হবে (যেখানে actor দের নাম থাকবে) এবং ratings একটি number। তারপর JSON.stringify দিয়ে কনভার্ট কর। কনভার্ট করার পর সেটাকে আবার জাভাস্ক্রিপ্ট অবজেক্টে কনভার্ট কর। 


// const movie = {
//     title: "Tenet",
//     releaseYear: 2020,
//     ratings: 4,
//     actors: [
//         {
//             name: "Elizabeth Debicki",
//             ratings: 4.4,
//         },
//         {
//             name: "John David Washington",
//             ratings: 4.5,
//         },
//         {
//             name: "Robert Pattinson",
//             ratings: 4.8,
//         },
//         {
//             name: "Kenneth Branagh",
//             ratings: 4.6,
//         },
//         {
//             name: "Aaron Taylor Johnson",
//             ratings: 4.7,
//         },
//         {
//             name: "Michael Caine",
//             ratings: 4.8,
//         },
//     ]
// };

// // converted into JSON
// const jsonMovie = JSON.stringify(movie);
// // console.log(jsonMovie);

// // converted into Object again.
// const jsObject = JSON.parse(jsonMovie);
// console.log(jsObject);


// এইবার project management system বানা। যেখানে অনেকগুলা প্রজেক্ট থাকবে একটা অ্যারের মধ্যে। প্রত্যেকটা প্রজেক্টের মধ্যে প্রজেক্টে নাম, project description, team members (array), deadlines এবং tasks। প্রতিটি task-এ title, assignee এবং status থাকবে। JSON.stringify দিয়ে কনভার্ট কর।

// const projectManagementSystem = 

// [{
//     projectName: "simple project",
//     projectDescription: "This is a simple project.This is a simple project.This is a simple project.This is a simple project.This is a simple project.This is a simple project.",
//     teamMembers:[
//         {
//             member1: "rahim",
//             member2: "rahim",
//             member3: "rahim",
//             member4: "rahim",
//             member5: "rahim",
//             member6: "rahim",
//         }
//     ],
//     deadlines: "30 dec",
//     tasks: [
//         {
//             title: "simpleOne",
//             assignee: "simple one manager",
//             status: "active",
//         },
//         {
//             title: "simpletwo",
//             assignee: "simple two manager",
//             status: "active",
//         },
//         {
//             title: "simplethre",
//             assignee: "simple three manager",
//             status: "active",
//         },
//         {
//             title: "simplefour",
//             assignee: "simple four manager",
//             status: "active",
//         },
//     ]
// },

// {
//     projectName: "simple project two",
//     projectDescription: "This is a simple project.This is a simple project.This is a simple project.This is a simple project.This is a simple project.This is a simple project.",
//     teamMembers:[
//         {
//             member1: "rahim",
//             member2: "rahim",
//             member3: "rahim",
//             member4: "rahim",
//             member5: "rahim",
//             member6: "rahim",
//         }
//     ],
//     deadlines: "30 dec",
//     tasks: [
//         {
//             title: "simpletwo",
//             assignee: "simple two manager",
//             status: "active",
//         },
//         {
//             title: "simpletwo",
//             assignee: "simple two manager",
//             status: "active",
//         },
//         {
//             title: "simplethre",
//             assignee: "simple three manager",
//             status: "active",
//         },
//         {
//             title: "simplefour",
//             assignee: "simple four manager",
//             status: "active",
//         },
//     ]
// }];


// const jsonPms = JSON.stringify(projectManagementSystem);
// console.log(jsonPms);


// ইকমার্স ওয়েবসাইটে product review-এর ডাটা বানিয়ে ফেল। যেখানে প্রত্যেকটা রিভিউ অবজেক্টে product name, reviewer details (name, email), rating, and review text থাকবে। এরপর সেই অবজেক্টটিকে JSON.stringify দিয়ে কনভার্ট কর। সেই json-কে আবার জাভাস্ক্রিপ্ট অ্যারেতে কনভার্ট কর। 

// const ProductReview = {
//     productName: "Apple",
//     reviewerDetails:
//     [  
//         {
//             name: "mr x",
//             email: "fsljd@gmail.com",
//             rating: 4.5,
//             reviewText: "This product is really good",
//         },
//         {
//             name: "mr x",
//             email: "fsljd@gmail.com",
//             rating: 4.5,
//             reviewText: "This product is really good",
//         },
//         {
//             name: "mr x",
//             email: "fsljd@gmail.com",
//             rating: 4.5,
//             reviewText: "This product is really good",
//         },
//         {
//             name: "mr x",
//             email: "fsljd@gmail.com",
//             rating: 4.5,
//             reviewText: "This product is really good",
//         },
//     ]
// };

// const jsonProduct = JSON.stringify(ProductReview);
// console.log(jsonProduct);

// const jsonObject = JSON.parse(jsonProduct);
// console.log(jsonObject);