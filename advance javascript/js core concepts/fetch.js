// | Concept | What it Does | When to Use |
// | --------------------- | 

// | ** `JSON.parse()` ** Converts a JSON string into a JavaScript object 
// **| When you already have JSON in string form(e.g., from`localStorage`, or a server response as a string) |

// | ** `response.json()`  A method that reads a streamed HTTP response and converts it into a JavaScript object When you fetch data from an API using`fetch()` |

fetch('https://jsonplaceholder.typicode.com/users/2')

.then((response) => response.json())
.then(data => console.log(data))
.catch(error => console.log(error));
