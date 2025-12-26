function mainFunction(callback) {
  console.log("I am the main function");

  // Using the callback (it's a function, so we call it)
  callback();  // <-- MUST be inside greet() to run the callback
};

// callback(); // ❌ This will throw an error: "callback is not defined"
// 🔴 This throws an error because callback was only available inside the greet() function — not outside of it.



function sayHi() {
  console.log("Hi from callback!");
}

mainFunction(sayHi); // ← Pass the function as an argument