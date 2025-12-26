// 'use strict' (Strict Mode) is a special mode in JavaScript that enforces stricter parsing and error handling in your code to help you write cleaner, safer, and less error-prone JavaScript.

// ✅ How to Enable Strict Mode

// 1. In Entire Script


// let x = 10;
// // all code in this file is now in strict mode

// 2. In a Specific Function
// function myFunction() {
//   'use strict';
//   // strict mode applies only inside this function
// }

// 🚀 Top Use Cases & Benefits


// 1. 🔍 Catches Silent Errors

// x = 5; // ❌ ReferenceError: x is not defined
// Without strict mode, this would create a global variable — which is a common bug.

// 2. 🛡️ Prevents Accidental Globals

// function test() {
//   'use strict';
//   myVar = 10; // ❌ ReferenceError
// }
// You must declare variables using let, const, or var.

// 3. 🔄 Eliminates this Defaults to window

// 'use strict';
// function showThis() {
//   console.log(this); // ❌ undefined (instead of window)
// }
// showThis();
// This avoids mistakes in OOP code where this is misused.

// 4. ❌ Disallows Duplicated Parameter Names

// 'use strict';
// function bad(a, a) { // ❌ SyntaxError
//   return a;
// }


// 5. 🔐 Makes eval() Safer

// 'use strict';
// eval("let x = 2;");
// console.log(x); // ❌ ReferenceError: x is not defined
// In strict mode, variables declared inside eval() stay inside eval.


// 6. ❌ Disallows Deleting Variables or Functions

// 'use strict';
// let name = "Alice";
// delete name; // ❌ SyntaxError


// 🧠 Summary Table
// Feature	Without 'use strict'	With 'use strict'
// Undeclared variables	Allowed (becomes global)	❌ Error
// Duplicate parameter names	Allowed	❌ Error
// this in functions (non-methods)	window	undefined
// Deleting variables/functions	Allowed (ignored silently)	❌ Error
// eval() creates global variables	Yes	No