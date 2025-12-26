//  The with statement in JavaScript is a rarely used (and often discouraged) feature that allows you to temporarily extend the scope chain for an object, making its properties accessible as if they were local variables.

const person = { name: "John", age: 30 };

with (person) {
    console.log(name);
    console.log(age);
}
