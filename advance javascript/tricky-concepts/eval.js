// const num = 5;
// eval("console.log(num + 5)");


// let user = 'regular dude';
// const userInput = "user = 'Hacker!'";
// eval(userInput);
// console.log(user);

var user = 'regular dude'; // <-- var is function-scoped and attaches to global object in some environments
const userInput = "user = 'Hacker!'";
eval(userInput);
console.log(user); // Outputs: Hacker!
