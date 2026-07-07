export const questionsData = {
  js: [
    {
      question: "What is the difference between let, const and var?",
      answer:
        "var is function-scoped and hoisted with an 'undefined' initial value. let and const are block-scoped and live in the temporal dead zone until their declaration line runs. const additionally can't be reassigned after initialization (though object/array contents can still be mutated).",
    },
    {
      question:
        "What is the difference between var, let, and const? (Detailed)",
      answer:
        "var is function-scoped, can be redeclared and reassigned, and is hoisted with an initial value of undefined.\n\nlet is block-scoped, cannot be redeclared in the same scope but can be reassigned. Although it is hoisted, it remains in the Temporal Dead Zone until it is initialized.\n\nconst is also block-scoped but cannot be redeclared or reassigned. It must be initialized at the time of declaration. However, if it holds an object or array, the object's properties or array elements can still be modified because const protects the reference, not the contents.",
    },
    {
      question: "Why was let introduced when var already existed?",
      answer:
        "let was introduced in ES6 to solve issues with var, such as the lack of block scope, accidental redeclaration, and bugs caused by hoisting. It provides better scoping rules and helps developers write safer and more predictable code.",
    },
    {
      question: "What is Hoisting?",
      answer:
        "Hoisting is JavaScript's behavior of moving declarations to the top of their scope during the memory creation phase.\n\n- Variable declarations are hoisted, but only var is initialized with undefined\n- let and const are hoisted but remain in the Temporal Dead Zone until execution reaches their declaration\n- Function declarations are fully hoisted\n- Function expressions and arrow functions are not hoisted",
    },
    {
      question: "What is the Temporal Dead Zone (TDZ)?",
      answer:
        "The Temporal Dead Zone (TDZ) is the time between entering a scope and the point where a let or const variable is initialized. During this period, the variable exists but cannot be accessed.",
    },
    {
      question: "What is scope in JavaScript?",
      answer:
        "Scope defines where a variable is accessible in a JavaScript program. JavaScript has three types of scope:\n- Global scope: Variables accessible everywhere\n- Function scope: Variables accessible only within the function (var)\n- Block scope: Variables accessible only within the block { } (let, const)",
    },
    {
      question: "What is variable shadowing?",
      answer:
        "Variable shadowing occurs when a variable declared in an inner scope has the same name as a variable in an outer scope. The inner variable temporarily hides or 'shadows' the outer variable within that scope.\n\nExample:\n```javascript\nlet x = 10;\n\nfunction demo() {\n    let x = 20;\n    console.log(x); // 20\n}\n\ndemo();\nconsole.log(x); // 10\n```",
    },
    {
      question: "What is Execution Context?",
      answer:
        "Execution Context is the environment in which JavaScript code is executed. It contains all the information required to execute the code, including variables, functions, and the value of this.\n\nTypes of Execution Context:\n1. Global Execution Context (GEC)\n2. Function Execution Context (FEC)\n3. Eval Execution Context (rarely used)\n\nTwo phases:\n1. Memory Creation Phase - Allocates memory for variables and functions\n2. Execution Phase - Executes the code line by line",
    },
    {
      question: "What is the Call Stack?",
      answer:
        "The Call Stack is a data structure used by the JavaScript engine to keep track of function execution. It follows the LIFO (Last In, First Out) principle, meaning the last function added to the stack is the first one to be removed.\n\nWhenever a function is called, it is pushed onto the call stack. Once the function finishes execution, it is popped off the stack.\n\nExample:\n```javascript\nfunction first() { console.log('First'); }\nfunction second() { first(); console.log('Second'); }\nfunction third() { second(); console.log('Third'); }\nthird();\n```",
    },
    {
      question: "What is the Event Loop?",
      answer:
        "JavaScript is a single-threaded language, meaning it can execute only one task at a time. To handle asynchronous operations like API calls, timers, and file reading, JavaScript uses the Event Loop.\n\nThe Event Loop continuously checks whether the Call Stack is empty. If it is, it moves callbacks from the Callback Queue (or Microtask Queue) to the Call Stack for execution.",
    },
    {
      question: "What is Lexical Scope?",
      answer:
        "Lexical Scope means a function can access variables from its own scope and its outer (parent) scope. The scope is determined by where the function is defined, not where it is called.\n\nExample:\n```javascript\nlet name = 'Praveen';\n\nfunction outer() {\n    let age = 23;\n    \n    function inner() {\n        console.log(name); // Praveen\n        console.log(age);  // 23\n    }\n    \n    inner();\n}\n\nouter();\n```\nBecause inner() is lexically inside outer(), it can access both age and name.",
    },
    {
      question: "What is a Closure?",
      answer:
        "A Closure is created when an inner function remembers and accesses variables from its outer function even after the outer function has finished executing.\n\nExample:\n```javascript\nfunction counter() {\n    let count = 0;\n    \n    return function() {\n        count++;\n        console.log(count);\n    };\n}\n\nconst increment = counter();\nincrement(); // 1\nincrement(); // 2\nincrement(); // 3\n```",
    },
    {
      question: "What is 'this' in JavaScript?",
      answer:
        "'this' refers to the object that is currently calling the function. Its value depends on how the function is invoked, not where it is defined.\n\nExample:\n```javascript\nconst user = {\n    name: 'Praveen',\n    greet() {\n        console.log(this.name);\n    }\n};\n\nuser.greet(); // Praveen\n```",
    },
    {
      question: "What are First-Class Functions?",
      answer:
        "In JavaScript, functions are first-class citizens. This means functions are treated like any other variable. We can:\n- Store them in variables\n- Pass them as arguments\n- Return them from other functions\n- Store them in objects or arrays",
    },
    {
      question: "What is a Callback?",
      answer:
        "A callback is a function that is passed as an argument to another function and is executed after a specific task is completed. Callbacks are commonly used for asynchronous operations such as API calls, timers, file reading, and event handling.\n\nExample:\n```javascript\nfunction greet(name, callback) {\n    console.log('Hello ' + name);\n    callback();\n}\n\nfunction sayBye() {\n    console.log('Goodbye!');\n}\n\ngreet('Praveen', sayBye);\n```",
    },
    {
      question: "What is Callback Hell?",
      answer:
        "Callback Hell occurs when multiple asynchronous callbacks are nested inside each other, making the code difficult to read and maintain.\n\nExample:\n```javascript\nboilWater(() => {\n    addTea(() => {\n        addMilk(() => {\n            serveTea(() => {\n                console.log('Enjoy your Tea! ☕');\n            });\n        });\n    });\n});\n```\n\nSolution: Use Promises or async/await instead of deeply nested callbacks.",
    },
    {
      question: "What is a Promise?",
      answer:
        "A Promise is a JavaScript object that represents the eventual result of an asynchronous operation. It allows us to write asynchronous code without deeply nesting callbacks, making the code cleaner and easier to maintain.\n\nA Promise has three states:\n1. Pending - Initial state, operation is in progress\n2. Fulfilled (Resolved) - Operation completed successfully\n3. Rejected - Operation failed with an error\n\nExample:\n```javascript\nconst promise = new Promise((resolve, reject) => {\n    // async operation\n    if (success) resolve(data);\n    else reject(error);\n});\n```",
    },
    {
      question: "What is Async/Await?",
      answer:
        "async and await are features built on top of Promises that make asynchronous code easier to read and write.\n\n- The async keyword makes a function return a Promise automatically\n- The await keyword pauses the execution of the async function until the Promise is resolved or rejected\n\nExample:\n```javascript\nasync function fetchData() {\n    try {\n        const response = await fetch('/api/users');\n        const data = await response.json();\n        return data;\n    } catch (error) {\n        console.error(error);\n    }\n}\n```",
    },
    {
      question: "What is a Higher-Order Function?",
      answer:
        "A Higher-Order Function is a function that either takes one or more functions as arguments or returns another function. They are widely used in JavaScript to write reusable, clean, and functional code.\n\nCommon Higher-Order Functions:\n- map(): Transforms each element of an array\n- filter(): Filters elements based on a condition\n- reduce(): Reduces array to a single value\n- forEach(): Executes a function on each element\n\nExample:\n```javascript\nfunction multiplyBy(x) {\n    return function(y) {\n        return x * y;\n    };\n}\n\nconst double = multiplyBy(2);\nconsole.log(double(5)); // 10\n```",
    },
    {
      question: "What is Currying?",
      answer:
        "Currying is a functional programming technique where a function that takes multiple arguments is transformed into a sequence of functions, each taking one argument. Instead of calling a function like f(a, b), we call it as f(a)(b).\n\nExample:\n```javascript\nfunction volume(length) {\n    return function(breadth) {\n        return function(height) {\n            return length * breadth * height;\n        };\n    };\n}\n\nconsole.log(volume(10)(5)(2)); // 100\n```\n\nBenefits: Code reusability, partial application, modular and maintainable code.",
    },
    {
      question: "What is a Pure Function?",
      answer:
        "A pure function is a function that:\n1. Always returns the same output for the same input\n2. Does not produce any side effects\n\nIt doesn't modify external variables, perform API calls, or change the application's state. Pure functions are predictable, easier to test, and easier to debug.\n\nExample:\n```javascript\nfunction add(a, b) {\n    return a + b;\n}\n\nconsole.log(add(2, 3)); // 5\nconsole.log(add(2, 3)); // 5 (always the same)\n```",
    },
    {
      question: "What is an Impure Function?",
      answer:
        "An impure function is a function whose output may change even for the same input because it depends on or modifies external state. It can:\n- Update global variables\n- Modify objects\n- Perform API calls\n- Read from databases\n- Interact with the DOM\n\nExample:\n```javascript\nlet count = 0;\n\nfunction increment() {\n    count++; // Modifies external state\n    return count;\n}\n```",
    },
    {
      question: "What is an IIFE (Immediately Invoked Function Expression)?",
      answer:
        "An IIFE is a function that is executed immediately after it is defined. It is mainly used to create a private scope and avoid polluting the global namespace.\n\nExample:\n```javascript\n(function() {\n    console.log('Hello');\n})(); // Hello\n\n(function() {\n    let message = 'Private Variable';\n    console.log(message);\n})(); // Private Variable\n\nconsole.log(message); // ReferenceError: message is not defined\n```",
    },
    {
      question: "What is JavaScript?",
      answer:
        "JavaScript (JS) is a lightweight, interpreted programming language primarily used to create interactive and dynamic content on websites. Alongside HTML (the structure) and CSS (the style), JS forms the core foundation of the World Wide Web. It allows web pages to react to user inputs instantly without needing a full page reload.",
    },
    {
      question:
        "If JavaScript is Single Threaded, how does it perform asynchronous operations?",
      answer:
        "JavaScript itself is single-threaded, but the browser (or Node.js runtime) provides APIs like setTimeout, fetch, and event listeners. These operations are handled outside the JavaScript engine. When they complete, their callbacks are placed into queues, and the Event Loop schedules them back onto the Call Stack when it's empty.",
    },
    {
      question: "What is the Fetch API?",
      answer:
        "Fetch API is a modern JavaScript API used to make HTTP requests to servers. It returns a Promise and supports asynchronous operations.\n\nGET Example:\n```javascript\nfetch('https://jsonplaceholder.typicode.com/users')\n    .then(response => response.json())\n    .then(data => console.log(data))\n    .catch(error => console.log(error));\n```\n\nPOST Example:\n```javascript\nfetch('https://example.com/users', {\n    method: 'POST',\n    headers: {\n        'Content-Type': 'application/json'\n    },\n    body: JSON.stringify({\n        name: 'Praveen',\n        age: 24\n    })\n})\n.then(res => res.json())\n.then(data => console.log(data));\n```",
    },
    {
      question: "What is an Arrow Function?",
      answer:
        "An Arrow Function is a shorter syntax for writing functions introduced in ES6. It also has lexical this, meaning it inherits this from its surrounding scope.\n\nExample:\n```javascript\nconst add = (a, b) => a + b;\nconst greet = name => `Hello ${name}`;\n```",
    },
    {
      question: "What is Destructuring?",
      answer:
        "Destructuring allows us to extract values from arrays or objects into separate variables in a clean and concise way.\n\nObject Destructuring:\n```javascript\nconst user = { name: 'Praveen', age: 24 };\nconst { name, age } = user;\nconsole.log(name, age);\n```\n\nArray Destructuring:\n```javascript\nconst numbers = [1, 2, 3];\nconst [first, second] = numbers;\nconsole.log(first, second);\n```\n\nIt makes code cleaner, more readable, and reduces repetitive property access. I use destructuring extensively in React components to access props and state, while handling API responses, and in Node.js controllers to extract values from req.body, req.params, and req.query.",
    },
    {
      question: "What is the Spread Operator?",
      answer:
        "The Spread Operator expands an array or object into individual elements. It is mainly used for copying, merging, or passing elements.\n\nObject Spread:\n```javascript\nconst user = { name: 'Praveen', age: 23 };\nconst updatedUser = { ...user, age: 24 };\nconsole.log(updatedUser);\n```\n\nArray Spread:\n```javascript\nconst numbers = [1, 2, 3];\nconst newNumbers = [...numbers, 4, 5];\nconsole.log(newNumbers);\n```",
    },
    {
      question: "What is the Rest Operator?",
      answer:
        "The Rest Operator collects multiple values into a single array or object. It is mainly used in function parameters and destructuring.\n\nExample:\n```javascript\nfunction sum(...numbers) {\n    return numbers.reduce((total, num) => total + num, 0);\n}\n\nconsole.log(sum(10, 20, 30, 40)); // 100\n```",
    },
    {
      question: "What is the difference between Shallow Copy and Deep Copy?",
      answer:
        "A shallow copy copies only the first level of an object. Nested objects still share the same memory reference.\n\nA deep copy recursively copies all nested objects, creating completely independent copies.\n\nShallow Copy:\n```javascript\nconst user = { name: 'Praveen', address: { city: 'Hyderabad' } };\nconst copy = { ...user };\ncopy.name = 'Rahul';\ncopy.address.city = 'Delhi';\nconsole.log(user.address.city); // Delhi (original affected!)\n```\n\nDeep Copy:\n```javascript\nconst copy = structuredClone(user);\n// OR: const copy = JSON.parse(JSON.stringify(user));\ncopy.address.city = 'Delhi';\nconsole.log(user.address.city); // Hyderabad (original not affected)\n```",
    },
    {
      question: "What are Shallow Copy methods?",
      answer:
        "Object Shallow Copy:\n```javascript\nconst copy = { ...user };\nconst copy = Object.assign({}, user);\n```\n\nArray Shallow Copy:\n```javascript\nconst copy = [...arr];\nconst copy = arr.slice();\n```",
    },
    {
      question: "What are Deep Copy methods?",
      answer:
        "```javascript\nconst copy = structuredClone(obj);\n// OR\nconst copy = JSON.parse(JSON.stringify(obj));\n```",
    },
    {
      question: "Why use Template Literals instead of string concatenation?",
      answer:
        "Template literals improve readability, support string interpolation using ${}, allow multi-line strings, and reduce the need for manual string concatenation.\n\nExample:\n```javascript\nconst mentor = 'Dr. Ravi';\nconst student = 'Praveen';\nconst message = `Hi ${student}, your mentorship session with ${mentor} is confirmed.`;\nconsole.log(message);\n```",
    },
    {
      question: "What is Optional Chaining (?.)?",
      answer:
        "Optional Chaining (?.) is used to safely access nested object properties or methods without throwing an error if a property is null or undefined. Instead of throwing an exception, it returns undefined.\n\nExample:\n```javascript\nconst user = { profile: { name: 'Praveen' } };\nconsole.log(user?.profile?.name); // Praveen\nconsole.log(user?.address?.city); // undefined (no error)\n```",
    },
    {
      question: "What is the Nullish Coalescing Operator (??)?",
      answer:
        "The Nullish Coalescing Operator (??) returns the right-hand value only when the left-hand value is null or undefined.\n\nUnlike the OR (||) operator, it does not treat 0, false, or an empty string ('') as missing values.\n\nExample:\n```javascript\nconst value1 = null ?? 'default'; // 'default'\nconst value2 = undefined ?? 'default'; // 'default'\nconst value3 = 0 ?? 'default'; // 0 (not 'default')\nconst value4 = '' ?? 'default'; // '' (not 'default')\n```",
    },
    {
      question: "What is the difference between || and ??",
      answer:
        "|| returns the right-hand value for any falsy value (false, 0, '', null, undefined, NaN).\n\n?? returns the right-hand value only when the left-hand value is null or undefined.\n\nExample:\n```javascript\nconsole.log(0 || 'default'); // 'default'\nconsole.log(0 ?? 'default'); // 0\n```",
    },
    {
      question: "How do you flatten a nested array without using flat()?",
      answer:
        "Using reduce with recursion:\n```javascript\nconst arr = [1, [2, [3, 4], 5], [6, 7]];\n\nconst flatten = (arr) =>\n    arr.reduce((acc, val) =>\n        acc.concat(Array.isArray(val) ? flatten(val) : val), []\n    );\n\nconsole.log(flatten(arr)); // [1, 2, 3, 4, 5, 6, 7]\n```\n\nUsing recursion with for...of loop:\n```javascript\nfunction flatten(arr) {\n    let result = [];\n    for (let item of arr) {\n        if (Array.isArray(item)) {\n            result = result.concat(flatten(item));\n        } else {\n            result.push(item);\n        }\n    }\n    return result;\n}\n```",
    },
    {
      question: "What is a Map in JavaScript?",
      answer:
        "A Map is a collection of key-value pairs where keys can be of any data type, and it maintains insertion order.\n\nExample:\n```javascript\nconst map = new Map();\nmap.set('name', 'Praveen');\nmap.set('age', 24);\n\nconsole.log(map.get('name')); // Praveen\nconsole.log(map.has('age')); // true\nconsole.log(map.size); // 2\n\nfor (const [key, value] of map) {\n    console.log(key, value);\n}\n```",
    },
    {
      question: "Why use Map instead of Object?",
      answer:
        "Map allows keys of any type, maintains insertion order, provides built-in methods like set, get, has, delete, and is generally better for frequent additions and deletions.",
    },
    {
      question: "What is a Set in JavaScript?",
      answer:
        "A Set stores only unique values. Duplicates are removed automatically.\n\nExample:\n```javascript\nconst set = new Set([1, 2, 2, 3, 3, 4]);\nconsole.log(set); // Set(4) {1, 2, 3, 4}\n```",
    },
    {
      question: "What is WeakMap?",
      answer:
        "A WeakMap is like a Map, but:\n- Only objects can be keys\n- Keys are weakly referenced, so they can be garbage collected\n\nExample:\n```javascript\nconst wm = new WeakMap();\nconst obj = {};\nwm.set(obj, 'Developer');\nconsole.log(wm.get(obj)); // Developer\n```",
    },
    {
      question: "What is WeakSet?",
      answer:
        "WeakSet stores only objects and objects are weakly referenced. Cannot store primitives like numbers or strings.\n\nExample:\n```javascript\nconst ws = new WeakSet();\nconst user = {};\nws.add(user);\nconsole.log(ws.has(user)); // true\n```",
    },
    {
      question: "What is the difference between == and ===?",
      answer:
        "== compares only values after type coercion, whereas === compares both value and type without type coercion. In modern JavaScript, === is recommended.\n\nExample:\n```javascript\nconsole.log(5 == '5'); // true (type coercion)\nconsole.log(5 === '5'); // false (different types)\n```",
    },
    {
      question:
        "What is the difference between Named Export and Default Export?",
      answer:
        "Named exports allow multiple exports from a file and require curly braces during import.\n```javascript\n// Named export\nexport const add = (a, b) => a + b;\nexport const subtract = (a, b) => a - b;\nimport { add, subtract } from './math';\n```\n\nA default export allows only one export and can be imported with any name without curly braces.\n```javascript\n// Default export\nexport default function multiply(a, b) { return a * b; }\nimport multiply from './math';\n```",
    },
    {
      question: "What is the difference between Arrow and regular function?",
      answer:
        "The main difference is that regular functions have their own this, while arrow functions inherit this from their surrounding lexical scope.\n\nExample:\n```javascript\nconst person = {\n    name: 'Praveen',\n    greet() {\n        setTimeout(function() {\n            console.log(this.name); // undefined (regular function has its own this)\n        }, 1000);\n        \n        setTimeout(() => {\n            console.log(this.name); // Praveen (arrow function inherits this)\n        }, 1000);\n    }\n};\n```",
    },
    {
      question: "What is Lexical this?",
      answer:
        "Lexical this means an arrow function does not create its own this. Instead, it inherits this from the surrounding scope where it was defined.\n\nExample:\n```javascript\nconst person = {\n    name: 'Praveen',\n    greet() {\n        const sayHi = () => {\n            console.log(this.name);\n        };\n        sayHi();\n    }\n};\n\nperson.greet(); // Praveen\n```",
    },
    {
      question: "What is the difference between Slice and Splice?",
      answer:
        "slice() returns a new array without modifying the original array.\n```javascript\nconst arr = [10, 20, 30, 40, 50];\nconst result = arr.slice(1, 4);\nconsole.log(result); // [20, 30, 40]\nconsole.log(arr); // [10, 20, 30, 40, 50]\n```\n\nsplice() modifies the original array by adding, removing, or replacing elements.\n```javascript\nconst arr = [10, 20, 30];\narr.splice(1, 1, 100);\nconsole.log(arr); // [10, 100, 30]\n```",
    },
    {
      question: "What is the difference between filter and find?",
      answer:
        "filter() returns all elements that match the condition.\n```javascript\nconst numbers = [1, 2, 3, 4, 5];\nconst even = numbers.filter(num => num % 2 === 0);\nconsole.log(even); // [2, 4]\n```\n\nfind() returns only the first element that matches the condition.\n```javascript\nconst numbers = [10, 20, 30];\nconst result = numbers.find(num => num > 15);\nconsole.log(result); // 20\n```",
    },
    {
      question:
        "What do these console.log outputs show? (Type coercion examples)",
      answer:
        "```javascript\nconsole.log('' == 0); // true\nconsole.log('' === 0); // false\n\nconsole.log(null == undefined); // true\nconsole.log(null === undefined); // false\n\nconsole.log(false == 0); // true\nconsole.log(false === 0); // false\n\nconsole.log([] == false); // true (JavaScript converts both values during loose equality comparison)\n\nconsole.log([] == []); // false (arrays are compared by reference)\nconsole.log({} == {}); // false (objects are compared by reference)\n\nconsole.log(NaN == NaN); // false (NaN is not equal to anything, even itself)\nconsole.log(NaN === NaN); // false\n\nconsole.log(typeof null); // 'object' (historical bug in JavaScript)\n```",
    },
    {
      question: "What is Time Complexity?",
      answer:
        "Time complexity is the amount of time an algorithm takes to execute as the input size increases.",
    },
    {
      question: "What is Space Complexity?",
      answer: "Space complexity is the amount of memory used by the algorithm.",
    },
  ],
  typescript: [
    {
      question:
        "What is the difference between 'interface' and 'type' in TypeScript?",
      answer:
        "Both describe shapes of data.\n\nInterface:\n- Supports declaration merging\n- Generally preferred for object shapes meant to be extended\n- Can be extended using 'extends'\n\nType:\n- Can represent unions, intersections, tuples, and primitives\n- Cannot be re-opened after it's declared\n- Uses '&' for intersection and '|' for union",
    },
    {
      question: "What is TypeScript?",
      answer:
        "TypeScript is an open-source programming language developed by Microsoft. It is a superset of JavaScript, which means every valid JavaScript program is also valid TypeScript. TypeScript adds features like static typing, interfaces, generics, and compile-time error checking, helping developers catch errors early and write more maintainable code.",
    },
    {
      question: "Why do we use TypeScript in Next.js instead of JavaScript?",
      answer:
        "Next.js supports both JavaScript and TypeScript, but many teams prefer TypeScript because it provides:\n- Static type checking\n- Better code quality\n- Improved developer productivity\n- Catches errors during development instead of at runtime\n- Better IntelliSense and auto-completion\n- Easier refactoring\n- Especially useful for large-scale applications where multiple developers work together",
    },
    {
      question: "What is Type Inference?",
      answer:
        "Type inference is a feature where TypeScript automatically determines the type of a variable based on the assigned value, so developers don't always need to specify types explicitly.\n\nExample:\n```typescript\nlet message = 'Hello'; // TypeScript infers string type\nmessage = 10; // Error: Type 'number' is not assignable to type 'string'\n```",
    },
    {
      question: "Is TypeScript interpreted?",
      answer:
        "No. TypeScript is compiled into JavaScript using the TypeScript compiler (tsc). Browsers understand JavaScript, not TypeScript.",
    },
    {
      question:
        "What is the difference between Static and Dynamically Typed Languages?",
      answer:
        "Dynamically typed languages (JavaScript):\n- Variable types are determined at runtime\n- Same variable can hold different types of values\n- Offers flexibility but may lead to runtime errors\n\nStatically typed languages (TypeScript):\n- Types are checked at compile time\n- Prevents type-related errors before execution\n- Improves code quality, maintainability, and developer productivity\n- Especially beneficial in large applications",
    },
    {
      question: "What is an Interface in TypeScript?",
      answer:
        "An interface is used to define the structure or shape of an object. It specifies the properties and methods an object should have without providing their implementation.\n\nExample:\n```typescript\ninterface Mentor {\n    id: number;\n    name: string;\n    specialization: string;\n}\n\nconst mentor: Mentor = {\n    id: 1,\n    name: 'Dr. Kumar',\n    specialization: 'Medicine'\n};\n```",
    },
    {
      question: "What is a Type Alias in TypeScript?",
      answer:
        "A type alias is another way to define custom types. Unlike interfaces, types are more flexible because they can represent primitives, unions, intersections, tuples, and function signatures in addition to objects.\n\nExample:\n```typescript\ntype Mentor = {\n    id: number;\n    name: string;\n};\n\ntype Status = 'active' | 'inactive';\ntype ID = string | number;\n```",
    },
    {
      question: "What are Generics in TypeScript?",
      answer:
        "Generics allow us to write reusable and type-safe code by making functions, classes, or interfaces work with different data types while preserving type information.\n\nExample:\n```typescript\nfunction identity<T>(value: T): T {\n    return value;\n}\n\nidentity('Praveen'); // T is string\nidentity(100); // T is number\nidentity(true); // T is boolean\n```",
    },
    {
      question: "What are Enums in TypeScript?",
      answer:
        "Enums are used to define a set of named constant values, making the code more readable and reducing the use of hardcoded strings or numbers.\n\nExample:\n```typescript\nenum UserRole {\n    STUDENT = 'student',\n    MENTOR = 'mentor',\n    ADMIN = 'admin'\n}\n\nconst role: UserRole = UserRole.STUDENT;\n```",
    },
  ],
  react: [
    {
      question: "What is the Virtual DOM and why does React use it?",
      answer:
        "The Virtual DOM is a lightweight in-memory representation of the real DOM. React diffs the new virtual tree against the previous one and applies only the minimal set of real DOM updates, which is cheaper than re-rendering the whole page on every change.",
    },
    {
      question: "What is React?",
      answer:
        "React is an open-source JavaScript library developed by Meta for building fast, reusable, and component-based user interfaces, especially for Single Page Applications (SPAs). It uses a Virtual DOM to efficiently update only the changed parts of the UI, improving performance.",
    },
    {
      question: "What is Reconciliation?",
      answer:
        "Reconciliation is React's process of comparing the old Virtual DOM with the new Virtual DOM to identify what has changed. It then updates only those changed elements in the Real DOM instead of re-rendering the entire page.",
    },
    {
      question: "Why is Virtual DOM faster?",
      answer:
        "The Real DOM operations are expensive because they involve layout calculation, painting, and reflow. The Virtual DOM performs comparisons in memory (JavaScript objects), which is much faster. React batches updates and applies only the necessary changes to the Real DOM.",
    },
    {
      question: "What is JSX?",
      answer:
        "JSX stands for JavaScript XML. It is a syntax extension that allows us to write HTML-like code inside JavaScript. During compilation, Babel converts JSX into React.createElement() calls. Babel is a JavaScript compiler (transpiler) that converts modern JavaScript (ES6+) and JSX into browser-compatible JavaScript.",
    },
    {
      question: "What is Diffing in React?",
      answer:
        "Diffing is the algorithm React uses to compare the old and new Virtual DOM and identify differences. Reconciliation is React's complete process of updating the UI. It includes diffing the Virtual DOM and applying the minimal changes to the Real DOM.",
    },
    {
      question: "What are Props in React?",
      answer:
        "Props (Properties) are a mechanism in React used to pass data from a parent component to a child component. They make components reusable because the same component can display different data based on the props it receives.\n\nProps are read-only (immutable), which means a child component should never modify them. If the data needs to change, the parent component should update the value and pass the updated props to the child.\n\nIn my projects, I use props extensively to pass user information, API responses, event handlers, and configuration values from parent components to reusable UI components.",
    },
    {
      question: "What is State in React?",
      answer:
        "State is used to store dynamic data within a React component. Unlike props, state belongs to the component itself and can change over time. Whenever the state is updated using the setter function, React automatically re-renders the component to reflect the latest UI.\n\nIn my projects, I use state to manage form inputs, loading indicators, modal visibility, API responses, filters, pagination, and user interactions.\n\nNote: State updates are asynchronous and React batches multiple updates together for better performance.",
    },
    {
      question:
        "What is the difference between Controlled and Uncontrolled Components?",
      answer:
        "Controlled Component:\n- Form input is controlled by React state\n- Value comes from the component's state\n- Every change is handled using an onChange event\n- Easier to perform validation, display errors, and manage form data\n\nUncontrolled Component:\n- Browser manages the input value\n- React accesses it using a ref only when needed\n\nIn my projects, almost all forms such as login, registration, mentor booking, and profile update use controlled components because they require validation, API submission, and real-time updates.",
    },
    {
      question: "Why shouldn't we use index as a key in React lists?",
      answer:
        "React uses keys during its reconciliation process to identify which items have changed, been added, or removed. If we use the array index as the key and the list changes due to insertion, deletion, or reordering, React may incorrectly associate components with different data. This can lead to unnecessary re-renders or incorrect UI state.\n\nTherefore, whenever possible, I use a unique and stable identifier, such as a database ID.",
    },
    {
      question: "What is Lifting State Up?",
      answer:
        "Lifting State Up is the process of moving state from child components to their nearest common parent so that multiple child components can access and update the same data. Instead of maintaining duplicate state in different components, we keep a single source of truth in the parent component and pass the data and update functions down through props.",
    },
    {
      question:
        "What is the difference between Class Component and Functional Component?",
      answer:
        "Class Component:\n- Written using ES6 classes\n- Extends React.Component\n- Uses render() method to return JSX\n- Before React Hooks, used to manage state and lifecycle methods\n\nFunctional Component:\n- JavaScript function that returns JSX\n- With React Hooks (React 16.8+), can manage state, side effects, and other React features\n- Simpler and more concise",
    },
    {
      question: "What is a Side Effect in React?",
      answer:
        "A side effect is any operation performed by a component that affects something outside of rendering the UI or depends on external resources. React components should ideally only return JSX. Operations like API calls, timers, subscriptions, or directly manipulating the DOM are considered side effects.",
    },
    {
      question: "What are Lifecycle Methods in React?",
      answer:
        "Lifecycle methods are special methods in React Class Components that run during different stages of a component's life—mounting, updating, and unmounting. In Functional Components, these lifecycle behaviors are handled using the useEffect Hook.",
    },
    {
      question: "What is useState in React?",
      answer:
        "useState is a React Hook used to manage state in functional components. It allows a component to store dynamic data such as form inputs, API responses, loading states, modal visibility, and user interactions. Whenever the state is updated using its setter function, React schedules a re-render so the UI reflects the latest state.",
    },
    {
      question: "What is useEffect in React?",
      answer:
        "useEffect is a React Hook used to perform side effects in functional components. Side effects include API calls, subscriptions, timers, event listeners, updating the document title, or interacting with external systems.\n\n- By default, useEffect runs after the component has rendered\n- The cleanup function runs before the component unmounts or before the effect runs again\n- It is used to remove timers, event listeners, subscriptions, or WebSocket connections to prevent memory leaks",
    },
    {
      question: "What is useRef in React?",
      answer:
        "useRef is a React Hook that creates a mutable object whose value persists across component re-renders without causing the component to re-render when it changes.\n\nIt is mainly used for:\n- Accessing DOM elements directly\n- Storing mutable values that should persist across renders\n- Managing timers, intervals, and previous values\n\nReact does not track changes to ref.current, so updating a ref simply changes the stored value without notifying React that the UI should be updated.",
    },
    {
      question: "What is useMemo in React?",
      answer:
        "useMemo is a performance optimization Hook that memorizes the result of an expensive computation. It recomputes the value only when its dependencies change, avoiding unnecessary calculations on every render.",
    },
    {
      question: "What is useCallback in React?",
      answer:
        "useCallback memoizes a function. React returns the same function reference between renders unless one of its dependencies changes. It is commonly used to prevent unnecessary re-renders of child components, especially when those components are wrapped with React.memo.",
    },
    {
      question: "What is React.memo?",
      answer:
        "React.memo is a Higher-Order Component that memoizes a functional component. If the component's props haven't changed, React skips re-rendering it, improving performance.",
    },
    {
      question:
        "When should you use useMemo, useCallback, and React.memo together?",
      answer:
        "I use React.memo to prevent unnecessary re-renders of child components, useCallback to provide stable function references as props, and useMemo to cache expensive computed values. Together, they help optimize performance in components that render frequently or process large amounts of data. However, I only use them after identifying an actual performance bottleneck, as unnecessary memoization can add overhead.",
    },
    {
      question: "What is Lazy Loading in React?",
      answer:
        "Lazy Loading is a performance optimization technique where components or modules are loaded only when they are needed, instead of loading the entire application during the initial page load. This reduces the initial bundle size, improves First Contentful Paint (FCP), and makes the application load faster.\n\nExample:\n```javascript\nimport { lazy, Suspense } from 'react';\n\nconst Dashboard = lazy(() => import('./Dashboard'));\n\n<Suspense fallback={<Loader />}>\n    <Dashboard />\n</Suspense>\n```",
    },
    {
      question: "What is Code Splitting?",
      answer:
        "Code Splitting is the process of dividing a large JavaScript bundle into smaller chunks. Instead of downloading the entire application at once, React loads only the required chunks, reducing the initial bundle size and improving page load performance.",
    },
    {
      question:
        "What is the difference between Lazy Loading and Code Splitting?",
      answer:
        "Code Splitting divides the application into smaller bundles, while Lazy Loading determines when those bundles should be downloaded. In practice, React Lazy works together with dynamic imports to achieve lazy loading of code-split bundles.",
    },
    {
      question: "What is Suspense in React?",
      answer:
        "Suspense is a React component that displays a fallback UI while waiting for a lazy-loaded component or other asynchronous resource to finish loading.",
    },
    {
      question: "What is Virtualization in React?",
      answer:
        "Virtualization is a performance optimization technique used for rendering very large lists efficiently. Instead of rendering all items in the DOM, only the items currently visible in the viewport are rendered. As the user scrolls, React removes items that go out of view and renders new visible items.",
    },
    {
      question: "What is Pagination?",
      answer:
        "Pagination is a technique used to divide a large dataset into smaller pages instead of loading all records at once. It improves performance, reduces server load, and enhances the user experience.\n\nThe main types are offset-based pagination, which uses skip() and limit(), and cursor-based pagination, which uses the last record as a cursor for better performance.",
    },
    {
      question: "What is the difference between useEffect and useLayoutEffect?",
      answer:
        "useEffect:\n- Runs after the UI is painted\n- Used for side effects like API calls, subscriptions, and timers\n\nuseLayoutEffect:\n- Runs before the browser paints\n- Used when you need to read or modify the DOM (measuring element sizes, setting focus)\n- Helps avoid visible layout shifts",
    },
    {
      question: "What is React Fiber?",
      answer:
        "React Fiber is React's reconciliation engine introduced in React 16. Instead of rendering everything synchronously, Fiber breaks rendering into small units of work. This allows React to pause, resume, and prioritize updates, keeping the UI responsive even during expensive rendering.",
    },
    {
      question: "What is useDeferredValue in React?",
      answer:
        "useDeferredValue allows React to delay updating non-urgent values so urgent updates, like typing, stay responsive. It's useful when rendering or filtering large datasets because it improves user experience without requiring manual timers.\n\nExample:\n```javascript\nconst [search, setSearch] = useState('');\nconst deferredSearch = useDeferredValue(search);\n\nconst filtered = products.filter(product =>\n    product.name.toLowerCase().includes(deferredSearch.toLowerCase())\n);\n```",
    },
    {
      question: "What is Hydration in React/Next.js?",
      answer:
        "Hydration is the process where React attaches JavaScript event handlers to the HTML that was already rendered on the server, making the page fully interactive.\n\nIn Next.js, the server first sends HTML to the browser for fast page load and SEO. Initially, this HTML is just static content. React then runs on the client, compares it with the server-rendered HTML, and attaches event listeners. This process is called hydration.",
    },
    {
      question: "What is a Hydration Mismatch?",
      answer:
        "It happens when the HTML generated on the server is different from what React renders on the client.\n\nExample:\n```javascript\nfunction App() {\n    return <h1>{new Date().toLocaleTimeString()}</h1>;\n}\n```\n\n- Server renders: 10:30:00\n- Client renders a second later: 10:30:01\n- React compares them and warns: 'Hydration failed because the initial UI does not match...'",
    },
    {
      question: "What is the Context API in React?",
      answer:
        "Context API is a React feature that allows data to be shared globally across the component tree without passing props manually (prop drilling).\n\nExample:\n```javascript\nimport { createContext } from 'react';\n\nexport const UserContext = createContext();\n\n<UserContext.Provider value={{ name: 'Praveen' }}>\n    <App />\n</UserContext.Provider>\n```",
    },
    {
      question: "What is useContext in React?",
      answer:
        "useContext is a React Hook used to consume (read) the value provided by the Context API. It allows components to access context data without manually using the Consumer component.\n\nExample:\n```javascript\nimport { useContext } from 'react';\nimport { UserContext } from './UserContext';\n\nfunction Profile() {\n    const user = useContext(UserContext);\n    return <h1>{user.name}</h1>;\n}\n```",
    },
    {
      question: "If React has Context API, why do we need Redux Toolkit?",
      answer:
        "Context API is suitable for simple global state, such as themes or language preferences. Redux Toolkit is better for large applications because it provides:\n- Predictable state management pattern\n- Better performance optimizations\n- Middleware support\n- DevTools integration\n- Built-in handling for asynchronous operations with createAsyncThunk\n- Scales much better as the application grows",
    },
    {
      question: "What is Redux?",
      answer:
        "Redux helps manage global state efficiently, avoids prop drilling, centralizes application data, improves predictability, and simplifies debugging.",
    },
    {
      question: "What is Redux Toolkit?",
      answer:
        "Redux Toolkit is the official, recommended way to write Redux. It reduces boilerplate code by providing utilities like configureStore, createSlice, and createAsyncThunk, making Redux easier to write and maintain.\n\nIn my projects, I use Redux Toolkit to manage global state such as authentication, user information, and shared application data, while using React's useState for local component state.",
    },
  ],
  next: [
    {
      question:
        "What is the difference between getServerSideProps and getStaticProps?",
      answer:
        "getStaticProps runs at build time and produces a static page (optionally revalidated via ISR). getServerSideProps runs on every request on the server, so it's used when the page needs fresh, request-specific data.",
    },
    {
      question: "What is Next.js?",
      answer:
        "Next.js is a React framework developed by Vercel that provides production-ready features such as Server-Side Rendering (SSR), Static Site Generation (SSG), Incremental Static Regeneration (ISR), file-based routing, API routes, image optimization, and improved SEO. It helps developers build fast, scalable, and SEO-friendly web applications with minimal configuration.",
    },
    {
      question: "Why did you use Next.js instead of React?",
      answer:
        "React is a library for building user interfaces, whereas Next.js is a full-stack framework built on top of React. Next.js provides features like SSR, SSG, routing, image optimization, API routes, and better SEO out of the box. We chose Next.js because some pages in our application needed faster loading and better search engine visibility.",
    },
    {
      question: "What is Server-Side Rendering (SSR) in Next.js?",
      answer:
        "In Server-Side Rendering, the HTML for a page is generated on the server for every incoming request. The browser receives a fully rendered HTML page, which improves SEO and ensures users always see the latest data.\n\nUse cases: Dashboards, user profiles, booking systems, or any page where data changes frequently.\n\nAdvantage: Fresh data and better SEO.\n\nDisadvantage: Slightly slower than static pages because the server renders the page for every request.\n\nIn Next.js, we implement SSR using getServerSideProps() (Pages Router) or server components/data fetching in the App Router.",
    },
    {
      question: "What is Static Site Generation (SSG) in Next.js?",
      answer:
        "In Static Site Generation, Next.js generates the HTML during the build process. The generated pages are stored as static files and served directly to users, making them extremely fast.\n\nUse cases: Home page, About page, Blog posts, Documentation.\n\nAdvantages: Very fast loading, lower server load, and excellent SEO.\n\nDisadvantage: Content won't update until the site is rebuilt, unless using Incremental Static Regeneration (ISR).\n\nIn Next.js, we implement SSG using getStaticProps() (Pages Router) or server components in the App Router.",
    },
    {
      question: "What is Client-Side Rendering (CSR) in Next.js?",
      answer:
        "In Client-Side Rendering, the server initially sends a minimal HTML page and JavaScript bundle. React then fetches data in the browser and renders the UI.\n\nUse cases: Admin dashboards, chat applications, and highly interactive applications where SEO is less important.\n\nAdvantages: Rich user experience and smooth page transitions after the initial load.\n\nDisadvantages: Slower initial page load and weaker SEO compared to SSR or SSG.",
    },
    {
      question: "What is Incremental Static Regeneration (ISR) in Next.js?",
      answer:
        "Incremental Static Regeneration (ISR) combines the benefits of SSG and SSR. Pages are generated statically, but they can be regenerated automatically after a specified interval. This allows users to receive mostly static pages while ensuring the content stays reasonably fresh without rebuilding the entire application.\n\nExample:\n```javascript\nexport async function getStaticProps() {\n    const data = await fetchData();\n    \n    return {\n        props: { data },\n        revalidate: 60, // Regenerate every 60 seconds\n    };\n}\n```",
    },
    {
      question: "Which rendering strategy is best?",
      answer:
        "There isn't a single best strategy. The choice depends on the application's requirements:\n\n- If the page needs fresh data on every request → SSR\n- If the content rarely changes → SSG (best performance)\n- If the content updates periodically → ISR (good balance)\n- For authenticated dashboards or user-specific pages where SEO isn't required → CSR\n\nIn our LMS, we used SSR for pages that required fresh data (dashboards, user profiles), SSG for static pages (landing page, About page), and CSR for authenticated dashboard interactions after login.",
    },
    {
      question: "What is File-Based Routing in Next.js?",
      answer:
        "Next.js uses a file-based routing system, where every file inside the pages directory (or app directory in the App Router) automatically becomes a route. This eliminates the need to manually configure routes like we do in React Router, making navigation simpler and reducing boilerplate code.\n\nBenefits: Reduces configuration, keeps project organized, makes routing easier to understand because folder structure directly represents URL structure.",
    },
    {
      question: "What is Dynamic Routing in Next.js?",
      answer:
        "Dynamic routing allows us to create a single page that handles multiple URLs using route parameters. Instead of creating separate files for each resource, we define a dynamic route like [id].js, and Next.js passes the route parameter to the page.",
    },
    {
      question:
        "What's the difference between the Pages Router and the App Router?",
      answer:
        "Pages Router:\n- Older routing system\n- Each file in the pages directory maps to a route\n\nApp Router (Next.js 13+):\n- Uses folders with page.js or page.tsx files\n- Supports React Server Components\n- Supports nested layouts\n- Supports newer data-fetching patterns\n\nFor new projects, the App Router is generally recommended.",
    },
    {
      question: "What is a Catch-All Route in Next.js?",
      answer:
        "A Catch-All Route in Next.js is created using [...slug]. It matches multiple URL segments and stores them as an array in params.slug. It's useful for handling nested routes such as documentation pages, blog hierarchies, and dynamic categories.\n\nIf the route should also match the base path with no segments, we use an Optional Catch-All Route [[...slug]].",
    },
    {
      question: "What is useRouter in Next.js?",
      answer:
        "useRouter is used for programmatic navigation in Next.js. It also provides access to route parameters, query strings, and navigation methods like push, replace, and back.",
    },
    {
      question: "What is the Link component in Next.js?",
      answer:
        "The Link component enables client-side navigation and automatically prefetches linked pages in production, resulting in faster page transitions without a full browser refresh.",
    },
    {
      question: "What are Query Parameters in Next.js?",
      answer:
        "Query parameters are key-value pairs added to the end of a URL after a ?. They are used to send additional information to the server without changing the route. They are commonly used for filtering, searching, sorting, pagination, and passing optional data.",
    },
    {
      question: "Why shouldn't we use <a> instead of <Link> in Next.js?",
      answer:
        "An <a> tag causes a full page reload, which resets the React application state and is slower. The Link component performs client-side navigation, preserving the application state and providing faster transitions through prefetching.",
    },
    {
      question: "What is 'use client' in Next.js?",
      answer:
        "'use client' is a directive in Next.js that marks a component as a Client Component. It tells Next.js to render the component in the browser, allowing it to use browser APIs, React Hooks, event handlers, and client-side interactivity.\n\nBy default, all components in the App Router are Server Components.",
    },
    {
      question: "What is 'use server' in Next.js?",
      answer:
        "'use server' is a directive that marks a function as a Server Action. The function always runs on the server and can securely perform operations such as database queries, authentication, or API calls without exposing sensitive logic to the client.",
    },
    {
      question: "Can a Client Component import a Server Component?",
      answer:
        "A Client Component cannot directly import a Server Component because Server Components run only on the server. Instead, the Server Component should render the Client Component or pass data to it as props.",
    },
    {
      question: "Do I need to write 'use server' in every Server Component?",
      answer:
        "No. Server Components are the default in the App Router. You only use 'use server' when defining a Server Action or explicitly marking a function to run on the server.",
    },
    {
      question: "What are API Routes in Next.js?",
      answer:
        "API Routes in Next.js allow us to build backend APIs inside the same Next.js application. Instead of creating a separate Express server for simple APIs, we can define server-side functions inside the pages/api directory (or app/api in the App Router). These APIs run only on the server and can securely access databases, environment variables, and external services.",
    },
    {
      question: "Did you use Next.js API Routes in your project?",
      answer:
        "In my project, we primarily used a separate Node.js and Express.js backend because our application required complex business logic, JWT authentication, RBAC, and scalable REST APIs. However, I understand that Next.js API Routes are useful for smaller applications or server-side utilities.",
    },
    {
      question: "What is the next/image component?",
      answer:
        "The next/image component automatically optimizes images by resizing them, compressing them, lazy loading them, and serving modern image formats when possible. This improves page performance and Core Web Vitals.",
    },
    {
      question:
        "What is the difference between Server Components and Client Components?",
      answer:
        "Server Components:\n- Render on the server\n- Reduce the amount of JavaScript sent to the browser\n- Ideal for static or data-fetching UI\n\nClient Components:\n- Run in the browser\n- Required when we need interactivity (state management, event handlers, lifecycle hooks)",
    },
    {
      question: "What is Middleware in Next.js?",
      answer:
        "Middleware is code that runs before a request reaches a route or page. It can be used for authentication, authorization, redirects, logging, internationalization, or modifying requests and responses.",
    },
    {
      question: "What is the Authentication Flow in Next.js?",
      answer:
        "In our project, after a successful login, the backend validated the user's credentials and generated a JWT token. The token was stored securely and included in the Authorization header for subsequent API requests. Protected APIs verified the JWT, extracted the user information, and applied RBAC checks before processing the request. If the token was invalid or expired, the user was redirected to the login page.",
    },
    {
      question: "Why did you use Express instead of Next.js API Routes?",
      answer:
        "We chose Express.js because our platform had a dedicated backend with multiple REST APIs, JWT authentication, RBAC, MongoDB integration, and reusable middleware. Express gave us better separation of concerns and made it easier to scale the backend independently from the frontend. Next.js API Routes are more suitable for smaller projects or applications where a separate backend isn't required.",
    },
    {
      question: "If you're already using Express, why use Next.js?",
      answer:
        "Express handled our backend APIs and business logic, while Next.js was responsible for building the frontend with features like routing, server-side rendering, static generation, and performance optimizations. This separation allowed us to leverage the strengths of both technologies.",
    },
  ],
  node: [
    {
      question: "What is middleware in Express?",
      answer:
        "A middleware is a function with access to (req, res, next) that runs during the request/response cycle. It can modify req/res, end the cycle, or call next() to pass control to the next middleware — used for things like auth, logging, and parsing bodies.",
    },
    {
      question: "What is Node.js?",
      answer:
        "Node.js is an open-source JavaScript runtime built on Google's V8 JavaScript engine. It allows JavaScript to run outside the browser, making it possible to build server-side applications. Node.js is designed for scalable and high-performance applications because it uses an event-driven, non-blocking I/O model.",
    },
    {
      question: "Why Node.js?",
      answer:
        "We chose Node.js because it uses asynchronous, non-blocking I/O, making it highly efficient for handling many concurrent requests. Using JavaScript on both the frontend and backend also simplifies development and code sharing across the team.",
    },
    {
      question: "What is Node.js Architecture?",
      answer:
        "Node.js follows a Single-Threaded, Event-Driven, Non-Blocking I/O architecture. It uses a single main thread to handle incoming requests and delegates time-consuming tasks like file system operations, database queries, and network requests to the libuv thread pool or the operating system. Once the operation completes, the callback is placed in the Event Queue, and the Event Loop executes it when the Call Stack is free. This architecture allows Node.js to efficiently handle thousands of concurrent connections.",
    },
    {
      question: "Is Node.js Single Thread?",
      answer:
        "JavaScript execution in Node.js is single-threaded because it uses a single Call Stack. However, Node.js itself is not limited to one thread. It uses background threads (through libuv's thread pool) and the operating system to handle asynchronous operations such as file I/O, DNS lookups, and some cryptographic tasks.",
    },
    {
      question:
        "If Node.js is single-threaded, how does it handle 10,000 users?",
      answer:
        "JavaScript executes on a single thread, but most web applications are I/O-bound rather than CPU-bound. When a request needs to access MongoDB or read a file, Node.js delegates that operation to the operating system or libuv. While waiting, the Event Loop continues processing other incoming requests. This allows Node.js to handle thousands of concurrent connections efficiently.",
    },
    {
      question: "What is a Stream in Node.js?",
      answer:
        "A Stream is a way of processing data piece by piece (chunks) instead of loading the entire data into memory at once. Streams are useful when working with large files, videos, or network requests because they improve performance and reduce memory usage.\n\nTypes of Streams:\n- Readable → Read data\n- Writable → Write data\n- Duplex → Read + Write\n- Transform → Modify data while streaming",
    },
    {
      question: "What is a Buffer in Node.js?",
      answer:
        "A Buffer is a temporary memory area used by Node.js to store raw binary data. It is commonly used when reading files, handling network communication, or processing streams because JavaScript itself doesn't directly support binary data.\n\nExample:\n```javascript\nconst buffer = Buffer.from('Hello');\nconsole.log(buffer); // <Buffer 48 65 6c 6c 6f>\nconsole.log(buffer.toString()); // Hello\n```",
    },
    {
      question: "What is the Cluster module in Node.js?",
      answer:
        "The Cluster module allows a Node.js application to create multiple worker processes, usually equal to the number of CPU cores. Incoming requests are distributed among these workers, improving CPU utilization and increasing the application's ability to handle traffic.",
    },
    {
      question: "What are Worker Threads in Node.js?",
      answer:
        "Worker Threads allow CPU-intensive tasks to run in separate threads without blocking the main Event Loop. They are useful for heavy computations like image processing, data analysis, or encryption.",
    },
    {
      question: "What is Express.js?",
      answer:
        "Express.js is a lightweight and minimal web framework built on top of Node.js. It simplifies backend development by providing features like routing, middleware, request and response handling, and error management, allowing developers to build REST APIs quickly and efficiently.",
    },
    {
      question:
        "If Express.js is used in the project, then what is the use of Node.js?",
      answer:
        "Node.js and Express.js serve different purposes. Node.js is the runtime environment that allows JavaScript to run outside the browser, while Express.js is a web framework built on top of Node.js that simplifies building web servers and APIs. Express cannot run without Node.js because it depends on Node.js APIs like the HTTP module.",
    },
    {
      question: "What are the types of Middleware in Express?",
      answer:
        "1. Application Middleware: Runs for every request.\n```javascript\napp.use((req, res, next) => {\n    console.log('Request');\n    next();\n});\n```\n\n2. Route Middleware: Runs only for one route.\n```javascript\napp.get('/profile', authMiddleware, controller);\n```\n\n3. Error Middleware: Handles exceptions.\n```javascript\napp.use((err, req, res, next) => {\n    res.status(500).json({ error: err.message });\n});\n```\n\n4. Built-in Middleware:\n```javascript\napp.use(express.json()); // Parses JSON body\n```",
    },
    {
      question: "Why is Middleware useful?",
      answer:
        "Middleware promotes code reuse and keeps the application modular. Instead of writing authentication, logging, or validation logic in every route, we implement it once as middleware and reuse it wherever required.",
    },
    {
      question: "What is express.json()?",
      answer:
        "express.json() is built-in middleware that parses incoming JSON request bodies and makes the parsed data available through req.body.",
    },
    {
      question: "What is the Request Lifecycle in Express?",
      answer:
        "When a request reaches Express, it passes through middleware such as body parsing, authentication, and validation. If all middleware calls next(), the request reaches the controller, where the business logic executes. The controller interacts with the database and finally sends a response back to the client.",
    },
    {
      question: "What happens if you don't call next() in Express middleware?",
      answer:
        "If next() is not called and the middleware doesn't send a response, the request will remain pending because Express won't move to the next middleware or route handler.",
    },
    {
      question: "What is Routing in Express?",
      answer:
        "Routing is the mechanism that maps an incoming HTTP request (such as GET, POST, PUT, or DELETE) to a specific handler function. It allows us to define different endpoints for different operations in an application.",
    },
    {
      question:
        "What is the difference between Route Parameters and Query Parameters?",
      answer:
        "Route parameters identify a specific resource:\n```\n/api/mentor/123\n```\n\nQuery parameters are generally used for filtering, searching, sorting, or pagination:\n```\n/api/mentor?specialization=cardiology\n```",
    },
    {
      question: "What is a Controller in Express?",
      answer:
        "A controller contains the business logic of an API. It receives the request from the route, processes the request, interacts with the database or services, and sends the response back to the client.",
    },
    {
      question: "Why do we separate routes and controllers?",
      answer:
        "Separating routes from controllers improves code organization and maintainability. Routes define the URL mappings, while controllers contain the business logic. This separation makes the application easier to test, debug, and scale.",
    },
    {
      question: "Why should controllers be thin?",
      answer:
        "Controllers should mainly coordinate the request and response. Complex business logic should be moved to service classes or helper functions so that the code remains modular, reusable, and easier to test.",
    },
    {
      question: "What is Rate Limiting?",
      answer:
        "Rate limiting is a technique used to restrict the number of requests a client can make to a server within a specific time period. It protects APIs from abuse, brute-force attacks, DDoS attacks, and excessive usage, ensuring fair resource usage and improving application stability.\n\nExample using express-rate-limit:\n```javascript\nconst rateLimit = require('express-rate-limit');\n\nconst limiter = rateLimit({\n    windowMs: 15 * 60 * 1000, // 15 minutes\n    max: 100, // Max 100 requests\n    message: 'Too many requests. Please try again later.'\n});\n\napp.use(limiter);\n```\n\nFor the 101st request: 429 Too Many Requests",
    },
    {
      question: "What is MVC Architecture?",
      answer:
        "MVC stands for Model-View-Controller. It is a software design pattern that separates an application into three layers, making the code more organized and maintainable.\n\n- Model: Handles data and database operations\n- View: Represents the user interface\n- Controller: Contains the business logic and connects the View with the Model\n\nExample in a Node.js + Express application:\n- Model: Mongoose schemas like User, Course, Booking\n- Controller: Handles API logic such as login, booking, or course creation\n- View: React or Next.js frontend that displays data to users",
    },
    {
      question: "What is package.json?",
      answer:
        "package.json is the configuration file for a Node.js project. It stores project metadata, dependencies, scripts, version information, and other configuration required to manage the application.",
    },
    {
      question: "What is the difference between npm and npx?",
      answer:
        "npm (Node Package Manager) is used to install and manage packages, whereas npx (Node Package Execute) is used to execute packages without installing them globally.",
    },
  ],
  mongodb: [
    {
      question: "What is MongoDB?",
      answer:
        "MongoDB is a NoSQL, document-oriented database that stores data in flexible JSON-like documents called BSON. Unlike relational databases, MongoDB does not store data in tables and rows. It is highly scalable, schema-flexible, and well-suited for modern web applications.\n\nAlthough MongoDB itself is schema-less, we used Mongoose schemas to enforce validation, define data types, apply constraints such as required fields and uniqueness, and maintain consistent data across the application.",
    },
    {
      question:
        "What is the difference between a document and a collection in MongoDB?",
      answer:
        "A document is a single JSON-like (BSON) record, roughly analogous to a row in SQL. A collection is a group of documents, roughly analogous to a table — but documents in the same collection don't need identical fields.",
    },
    {
      question:
        "What is the difference between Embedding and Referencing in MongoDB?",
      answer:
        "Embedding:\n- Stores related data inside the same MongoDB document\n- Makes reads faster because everything is fetched in a single query\n- Ideal for small, closely related data that is accessed together\n\nReferencing:\n- Stores related data in separate collections using ObjectIds\n- Reduces data duplication\n- Better for large or frequently changing relationships\n- In Mongoose, referenced documents can be retrieved using the populate() method",
    },
    {
      question: "What is populate() in Mongoose?",
      answer:
        "populate() replaces referenced ObjectIds with the actual documents from related collections. It provides functionality similar to a JOIN in SQL.",
    },
    {
      question: "Why MongoDB instead of MySQL?",
      answer:
        "We chose MongoDB because our application handled semi-structured data that could evolve over time. MongoDB's flexible schema allowed us to adapt quickly without frequent database migrations, and it integrated well with the MERN stack.",
    },
    {
      question: "Why Mongoose if MongoDB is schema-less?",
      answer:
        "Mongoose provides schema validation, data modeling, middleware, and helper methods, ensuring data consistency and reducing errors before documents are stored.",
    },
    {
      question: "What is an Index in MongoDB?",
      answer:
        "An index is a special data structure that helps MongoDB find documents faster without scanning the entire collection. It improves read performance but slightly increases storage usage and slows down write operations because indexes must also be updated.\n\nExample:\n```javascript\nuserSchema.index({ email: 1 }, { unique: true });\n```",
    },
    {
      question: "Does an index always improve performance?",
      answer:
        "No. Indexes improve read operations but increase storage usage and slightly slow down insert, update, and delete operations because the indexes must also be maintained.",
    },
    {
      question: "What is the Aggregation Pipeline in MongoDB?",
      answer:
        "The aggregation pipeline is used to process, transform, and analyze data through multiple stages. It is commonly used for reporting, analytics, grouping, filtering, sorting, and calculating totals.\n\nExample:\n```javascript\ndb.bookings.aggregate([\n    { $match: { status: 'Completed' } },\n    { $group: { _id: '$mentorId', totalBookings: { $sum: 1 } } },\n    { $sort: { totalBookings: -1 } }\n]);\n```",
    },
    {
      question: "What are Transactions in MongoDB?",
      answer:
        "Transactions ensure that multiple database operations execute as a single unit. If any operation fails, MongoDB rolls back all previous operations, maintaining data consistency.",
    },
    {
      question: "How did you optimize MongoDB in your project?",
      answer:
        "I optimized MongoDB by:\n- Creating indexes on frequently queried fields\n- Returning only the required fields using projections\n- Implementing pagination\n- Using aggregation pipelines for filtering and grouping\n- Choosing the appropriate schema design with embedding or referencing",
    },
  ],
  auth: [
    {
      question:
        "What is the difference between authentication and authorization?",
      answer:
        "Authentication verifies who a user is (login). Authorization determines what an authenticated user is allowed to do (permissions/roles).",
    },
    {
      question: "What is JWT (JSON Web Token)?",
      answer:
        "JWT (JSON Web Token) is a secure way to transmit user information between a client and a server. It is commonly used for authentication and authorization in web applications.\n\nWhen a user logs in successfully, the server generates a JWT and sends it to the client. The client stores the token (usually in an HTTP-only cookie or secure storage) and includes it in the Authorization header (Bearer <token>) with future requests. The server verifies the token before allowing access to protected resources.\n\nA JWT consists of three parts:\n- Header – Contains the token type and signing algorithm\n- Payload – Contains claims like user ID, roles, and expiration time\n- Signature – Verifies that the token hasn't been modified\n\nAdvantages:\n- Stateless authentication\n- Scalable\n- Secure when signed properly\n- Widely used with REST APIs",
    },
    {
      question:
        "Where do you store the access token and refresh token, and why?",
      answer:
        "In our application, the access token is stored in memory or a secure HTTP-only cookie, and the refresh token is stored in a secure HTTP-only cookie.\n\nWe use HTTP-only cookies because they are not accessible through JavaScript, which helps protect against XSS (Cross-Site Scripting) attacks.\n\nThe access token is short-lived (typically 15–30 minutes), while the refresh token has a longer lifetime and is only used to generate a new access token when the current one expires.",
    },
    {
      question:
        "Suppose a user's role changes from Student to Mentor while they are already logged in. How would they receive the new permissions?",
      answer:
        "Since the user's role is part of the JWT payload, the existing access token will still contain the old role. The application won't automatically know about the change.\n\nOnce the current access token expires, the refresh token is used to generate a new access token. During that process, the server fetches the latest user details from the database and includes the updated role in the new JWT.\n\nIf the role change needs to take effect immediately, we can invalidate the user's current session or force them to log in again so they receive a new token with the updated permissions.",
    },
    {
      question:
        "If someone steals a valid JWT token, how can you prevent them from accessing the application?",
      answer:
        "There are several ways to reduce this risk:\n\n1. Use HTTPS so tokens can't be intercepted in transit\n2. Store tokens in HTTP-only Secure cookies to protect against XSS attacks\n3. Keep access tokens short-lived (15–30 minutes)\n4. Use refresh tokens to issue new access tokens instead of long-lived JWTs\n5. Maintain a token blacklist or session store so compromised tokens can be revoked after logout or suspicious activity\n6. Rotate refresh tokens after every use and monitor for unusual login activity",
    },
    {
      question: "Can JWT tokens be changed after they're issued?",
      answer:
        "No. Once a JWT is issued, its payload cannot be modified because the token is digitally signed. If anyone changes the payload, the signature becomes invalid, and the server will reject the token.\n\nIf a claim such as the user's role changes, we cannot update the existing token. Instead, we need to generate a new JWT containing the updated claims.\n\nIn our production issue, if users had already received tokens with incorrect role information, those tokens would continue to carry the incorrect role until they expired. Simply fixing the backend code would not update the existing tokens.\n\nTo handle this, we could either:\n- Force users to log in again\n- Maintain a token revocation mechanism or blacklist\n- More commonly, use short-lived access tokens with refresh tokens. When the access token expires, the refresh token is used to issue a new access token containing the correct role information, allowing users to continue without manually logging in again.",
    },
    {
      question: "What is RBAC (Role-Based Access Control)?",
      answer:
        "Role-Based Access Control is an authorization mechanism where access to resources is determined based on the user's role. After authentication, the application checks the user's role before allowing access to protected resources.",
    },
    {
      question: "Where do you check permissions in your application?",
      answer:
        "We enforce permissions on the backend using RBAC middleware. While the frontend may hide unauthorized buttons or pages for a better user experience, the backend always performs the final authorization check because frontend checks alone can be bypassed.",
    },
    {
      question: "Can frontend RBAC secure the application?",
      answer:
        "No. Frontend RBAC only improves the user experience by hiding or disabling UI elements. It cannot provide real security because users can manipulate frontend code or directly call backend APIs. Security must always be enforced on the backend.",
    },
    {
      question: "What is the difference between Local Storage and Cookies?",
      answer:
        "Local Storage:\n- Mainly used for storing non-sensitive client-side data (user preferences)\n- Offers more storage (5-10MB)\n- Accessible through JavaScript → vulnerable to XSS attacks\n\nCookies:\n- Commonly used for session management and authentication\n- Smaller storage limit (4KB)\n- Can be configured as HttpOnly and Secure\n- Automatically sent with HTTP requests\n- More suitable for authentication",
    },
    {
      question: "What is the difference between Stateful and Stateless?",
      answer:
        "Stateful applications store client session information on the server, whereas Stateless applications do not store client state. Each request in a stateless application contains all the information required to process it.",
    },
    {
      question: "What is REST?",
      answer:
        "REST (Representational State Transfer) is an architectural style used to build web services that allow clients and servers to communicate over HTTP. REST APIs use standard HTTP methods such as GET, POST, PUT, PATCH, and DELETE to perform CRUD operations on resources. They are stateless, scalable, and commonly exchange data in JSON format.",
    },
    {
      question: "Why are REST APIs Stateless?",
      answer:
        "Because every request contains all the information needed to process it, such as an Authorization token. The server doesn't need to remember previous requests, making REST APIs easier to scale and distribute across multiple servers.",
    },
    {
      question: "What is the difference between REST and SOAP?",
      answer:
        "REST and SOAP are both used for communication between client and server, but REST is an architectural style while SOAP is a protocol.\n\nREST:\n- Lightweight, faster\n- Mainly uses JSON\n- Stateless\n\nSOAP:\n- XML-based\n- More strict\n- Includes built-in standards for security and transactions",
    },
    {
      question: "Why did you choose REST in your project instead of SOAP?",
      answer:
        "I chose REST because it's lightweight, easy to develop and consume, uses JSON, integrates well with React and Next.js, and is ideal for building scalable web applications. SOAP provides advanced enterprise features like WS-Security and transactions, but those were not required for my project.",
    },
  ],
  selfIntroduction: [
    {
      question: "Tell me about yourself / Self Introduction",
      answer:
        "Good morning, and thank you for giving me this opportunity.\n\nMy name is Praveen Kumar Gangula, and I have around one and a half years of professional experience as a Full Stack Software Engineer, specializing in the MERN stack. I primarily work with React.js, Next.js, TypeScript, Node.js, Express.js, and MongoDB to build scalable web applications.\n\nI started my career at Klariti Learning as a Junior Software Engineer, where I worked on an advanced Learning Management System. I was responsible for developing frontend modules, building secure REST APIs, implementing JWT authentication, and optimizing application performance using SSR and SSG.\n\nCurrently, I'm working as an SDE-1 at Salaah Shots, where I contribute to a medical mentorship and LMS platform. My responsibilities include developing scalable frontend and backend features, designing REST APIs, implementing RBAC, and collaborating with cross-functional teams to deliver production-ready solutions.\n\nApart from my professional experience, I enjoy building personal projects. Some of my notable projects include a Banking SaaS application built with Next.js and a real-time MERN Chat application using Socket.IO, which helped me strengthen my full-stack development skills.\n\nI'm now looking for an opportunity where I can contribute as a Full Stack Engineer while continuing to grow technically and professionally.",
    },
    {
      question: "Why are you looking for a job change?",
      answer:
        "I'm grateful for the opportunities I've had at Salaah Shots, where I've gained valuable experience working on production-grade full-stack applications. At this stage of my career, I'm looking for an opportunity to work on larger-scale products, take on more ownership, learn from experienced engineers, and continue growing both technically and professionally. That's the primary reason I'm exploring new opportunities.",
    },
    {
      question: "Why did you join Salaah Shots after Klariti Learning?",
      answer:
        "I joined Salaah Shots because it offered an opportunity to work on a more complex product with greater ownership. At Klariti, I built a strong foundation by working on an LMS platform. At Salaah Shots, I expanded my responsibilities by working on both frontend and backend, building secure APIs, implementing authentication and authorization, and developing features for a medical mentorship platform.",
    },
    {
      question: "Why should we hire you?",
      answer:
        "I believe I can contribute from day one because I already have experience working on production applications, collaborating in Agile teams, and delivering end-to-end features. At the same time, I'm someone who enjoys learning quickly, takes ownership of my work, and continuously looks for ways to improve both technically and professionally.",
    },
    {
      question: "Explain about your current project (Salaah Shots)",
      answer:
        "Currently, I'm working as an SDE-1 at Salaah Shots, where we're building a Medical Mentorship and Learning Management Platform.\n\nThe platform is designed for medical aspirants preparing for exams like NEET-PG, INICET, USMLE, and PLAB. It allows students to connect with experienced doctors for one-on-one mentorship, book sessions, access learning resources, and track their preparation through personalized dashboards.\n\nI primarily work as a Full Stack Developer, contributing to both the frontend and backend. My responsibilities include developing new features, building secure REST APIs, implementing authentication and authorization, optimizing application performance, and fixing production issues.\n\nThe application is built using React.js, Vue.js, Node.js, Express.js, MongoDB, JWT authentication, and follows an Agile development process with Git and CI/CD.",
    },
    {
      question: "What are your day-to-day responsibilities as an SDE-1?",
      answer:
        "As an SDE-1, I work across both frontend and backend development. On the frontend, I build responsive and reusable UI components using React.js and integrate them with backend services. On the backend, I develop and maintain secure REST APIs using Node.js and Express.js, work with MongoDB for database operations, and implement authentication and authorization using JWT and RBAC.\n\nApart from feature development, I also optimize application performance, resolve production issues, participate in code reviews, and collaborate with designers, QA engineers, and product stakeholders to deliver new features in Agile sprints.",
    },
    {
      question: "What is your career gap and how did you utilize it?",
      answer:
        "I completed my Diploma in May 2019 and took a short break till June 2020 to prepare for B.Tech Lateral Entry. The gap also overlapped with the COVID-19 pandemic. I used this period to strengthen my basics and explore programming & web development, which supported my later studies and career in software development.",
    },
  ],
  projects: [
    {
      question: "Explain one feature you built from scratch",
      answer:
        "One of the most interesting features I developed from scratch at Salaah Shots was the Mentor Recommendation System.\n\nThe business problem was that students often struggled to choose the right mentor from a large list of available doctors, which caused confusion and delayed bookings.\n\nTo solve this, I designed a feature that recommends the two most suitable mentors based on the student's profile and preparation status.\n\nWe first collect information through a questionnaire, including the student's target exam (such as NEET-PG, INICET, USMLE, or PLAB), current stage of preparation, whether they are in their final year, internship, or post-internship, their preferred language, preparation resources, Grand Test performance, and the areas where they need improvement, such as MCQs, BTR analysis, or question-solving skills.\n\nOn the backend, I built the logic to process these responses and identify mentors whose expertise matched the student's requirements. Before recommending mentors, the system also checks each mentor's availability and ensures they have fewer than two bookings for that day, so students receive recommendations from mentors who are both relevant and available.\n\nFinally, instead of displaying a long list of mentors, the application recommends the top two mentors, allowing the student to choose one of them. This simplified the booking process, reduced decision fatigue, and helped distribute mentorship sessions more evenly among available mentors.\n\nI was responsible for designing the backend logic, developing the required REST APIs, integrating the feature with the frontend, testing different scenarios, and ensuring the recommendations were generated efficiently.",
    },
    {
      question:
        "How did you decide which mentor is the best mentor? (Scoring Mechanism)",
      answer:
        "We implemented a rule-based recommendation system rather than using machine learning.\n\nFirst, the student completes a questionnaire that captures details such as their target exam, current preparation stage, preferred language, preparation resources, Grand Test performance, and the areas where they need improvement.\n\nSimilarly, every mentor (Salaahkar) has a profile containing their areas of expertise, supported exams, languages, and mentoring specialties.\n\nOn the backend, I implemented a scoring mechanism where each answer from the student's questionnaire is compared against the mentor's profile. For every matching criterion, the mentor receives a predefined score. For example, if the target exam matches, it adds a certain weight; if the preferred language matches, additional points are awarded; if the mentor specializes in the student's weak areas, more weight is added.\n\nAfter calculating the total score for all eligible mentors, the system sorts them by score in descending order. Before returning the results, it also checks each mentor's daily booking count and excludes mentors who already have two bookings for that day. Finally, the top two mentors with the highest scores are recommended to the student.",
    },
    {
      question: "Why do you recommend only two mentors?",
      answer:
        "Initially, students had too many choices, which caused confusion and delayed bookings. Recommending only the two most relevant and available mentors simplified the decision-making process while still giving users a choice.",
    },
    {
      question: "How did you check that a mentor had fewer than two bookings?",
      answer:
        "Before returning recommendations, the API queries the bookings collection for the selected date, counts the number of active bookings for each mentor, and filters out mentors who already have two or more bookings.",
    },
    {
      question:
        "Suppose both recommended mentors get booked at the same time. What happens?",
      answer:
        "Before confirming a booking, the backend performs another availability check inside the booking API. Even if a mentor was available during recommendation, we validate again before creating the booking to prevent overbooking. If the mentor is no longer available, the API returns an appropriate response, and the frontend prompts the student to select another mentor.",
    },
    {
      question: "Did you decide the scoring values yourself?",
      answer:
        "The scoring criteria and weights were finalized after discussions with the product team and experienced doctors. My responsibility was to implement the scoring logic efficiently in the backend.",
    },
    {
      question:
        "Why didn't you use AI or Machine Learning for recommendations?",
      answer:
        "At our current scale, a rule-based recommendation system was sufficient because the recommendation criteria were clearly defined by the business team. It was easier to implement, explain, and maintain. If the platform grows significantly and we collect enough historical data, we could consider an ML-based recommendation system in the future.",
    },
    {
      question: "Explain one REST API you built (Mentor Booking API)",
      answer:
        "One REST API I developed was the Mentor Booking API.\n\nThe endpoint was POST /api/bookings. The request included the mentor ID, booking date, time slot, and other booking details.\n\nWhen a request reached the backend:\n1. JWT authentication verified the user's identity\n2. RBAC middleware ensured only students could create bookings\n3. Request payload was validated\n4. Checked whether the requested mentor and time slot were still available\n5. To prevent duplicate bookings, I queried the bookings collection before creating a new record\n\nIf the slot was available, the booking document was stored in MongoDB, and the API returned a success response containing the booking details. Otherwise, the API returned appropriate error responses such as 400 Bad Request, 401 Unauthorized, 403 Forbidden, or 409 Conflict if the slot had already been booked.\n\nI also implemented input validation, centralized error handling, and logging to make the API more reliable and easier to maintain.",
    },
    {
      question: "How did you debug the RBAC production issue?",
      answer:
        "Used browser DevTools, checked API responses, decoded the JWT token, reviewed backend middleware, and analyzed server logs.\n\nHow long did it take? Around 3–4 hours, including debugging, fixing, testing, and deployment.\n\nWhat was the root cause? An inconsistency between the role stored in the JWT token and the role expected by the RBAC middleware.\n\nWhat did you learn? Always validate authentication and authorization flows thoroughly, maintain consistent role naming, and add comprehensive test cases before deployment.",
    },
  ],
  others: [
    {
      question: "What is the difference between a Framework and a Library?",
      answer:
        "A library is a reusable collection of code that my application calls when needed, giving me full control over the application's flow.\n\nA framework provides a complete structure and controls the application's execution flow, calling my code at predefined points.\n\nReact is a library because it focuses on UI rendering.\n\nNext.js is a framework because it adds routing, server-side rendering, API routes, and project conventions on top of React.",
    },
    {
      question: "What is SCSS (Sassy CSS)?",
      answer:
        "SCSS (Sassy CSS) is a CSS preprocessor and one of the syntaxes of Sass (Syntactically Awesome Style Sheets). It extends CSS by adding features like variables, nesting, mixins, functions, inheritance, and reusable code, making stylesheets easier to write and maintain.\n\nAfter writing SCSS, it is compiled into standard CSS, which browsers can understand.\n\nWhy do we use SCSS?\n- Reduces code duplication\n- Improves readability\n- Makes CSS modular and maintainable\n- Supports reusable styles\n- Better organization for large projects",
    },
    {
      question: "What is Webpack?",
      answer:
        "Webpack is a module bundler that bundles JavaScript, CSS, images, and other assets into optimized files for the browser. It supports features like code splitting, tree shaking, loaders, plugins, and Hot Module Replacement (HMR), which improve application performance and developer experience.\n\n- Loaders transform non-JavaScript files (CSS, SCSS, images, TypeScript) into modules Webpack can process\n- Plugins extend Webpack's functionality, such as generating HTML files or optimizing builds",
    },
    {
      question: "What is ESLint?",
      answer:
        "ESLint is a static code analysis tool that identifies syntax errors, coding style issues, and potential bugs in JavaScript and TypeScript code. It helps maintain consistent code quality across a project.",
    },
    {
      question: "What is Storybook?",
      answer:
        "Storybook is a UI component development tool that allows developers to build, test, and document React components in isolation without running the entire application.",
    },
    {
      question: "What is Jest?",
      answer:
        "Jest is a JavaScript testing framework developed by Meta. It is widely used for unit testing and integration testing in React applications.\n\nExample:\n```javascript\nfunction add(a, b) {\n    return a + b;\n}\n\ntest('adds two numbers', () => {\n    expect(add(2, 3)).toBe(5);\n});\n```",
    },
    {
      question: "What is React Testing Library?",
      answer:
        "React Testing Library is used to test React components from the user's perspective. Instead of testing implementation details, it focuses on testing how users interact with the UI.\n\nExample:\n```javascript\nrender(<Button />);\nexpect(screen.getByText('Submit')).toBeInTheDocument();\n```",
    },
    {
      question: "What is CI/CD?",
      answer:
        "CI/CD stands for Continuous Integration and Continuous Deployment (or Continuous Delivery). It is a DevOps practice that automates building, testing, and deploying applications, enabling teams to release software quickly and reliably.\n\nContinuous Integration (CI):\n- Whenever a developer pushes code to a Git repository, an automated pipeline is triggered\n- The pipeline pulls the latest code, installs dependencies, builds the application, and runs automated tests\n- Helps catch bugs early and ensures new code integrates smoothly\n\nContinuous Deployment (CD):\n- After the CI pipeline succeeds, the application is automatically deployed to the target environment (staging or production)\n- Reduces deployment time and minimizes human errors\n\nCI/CD Flow: Developer → GitHub Push → CI Pipeline (Build + Test + Lint) → If Successful → CD Pipeline (Deploy) → Production Server",
    },
    {
      question: "What is a Load Balancer?",
      answer:
        "A Load Balancer is a component that distributes incoming client requests across multiple servers so that no single server becomes overloaded. This improves performance, scalability, and availability.\n\nWhy do we need it?\n- Prevents server overload\n- Improves response time\n- High availability\n- Fault tolerance\n- Better scalability\n\nCommon Load Balancing Algorithms:\n1. Round Robin: Requests sent one by one to each server\n2. Least Connections: Send request to the server handling the fewest active users\n3. IP Hash: A user with the same IP is routed to the same server (useful for maintaining sessions)",
    },
    {
      question:
        "If I open a website in 3 tabs and log out from one tab, how does it reflect in the other tabs?",
      answer:
        "When multiple tabs are opened for the same website, they share browser storage such as localStorage. On logout, the authentication token is removed. To notify other tabs immediately, I would listen for the browser's storage event or use the BroadcastChannel API.\n\nSolution 1: storage Event (Most Common):\n```javascript\nwindow.addEventListener('storage', (event) => {\n    if (event.key === 'token' && event.newValue === null) {\n        window.location.href = '/login';\n    }\n});\n```\n\nSolution 2: BroadcastChannel API (Modern):\n```javascript\nconst channel = new BroadcastChannel('auth');\nchannel.postMessage('logout');\n\n// Other tabs\nchannel.onmessage = (event) => {\n    if (event.data === 'logout') {\n        logout();\n    }\n};\n```\n\nSince sessionStorage is isolated per tab, changes in one tab are not visible to others. To synchronize logout, I would keep the authentication token in sessionStorage but use either the storage event (by writing a logout signal to localStorage) or the BroadcastChannel API to notify all open tabs.",
    },
    {
      question: "What is Throttling?",
      answer:
        "Throttling limits how often a function can execute within a specified time interval. Even if an event is triggered multiple times, the function executes at most once during the defined interval.",
    },
    {
      question: "What is Debouncing?",
      answer:
        "Debouncing is a programming technique that limits the execution of a function until a certain amount of time has passed without the event being triggered. It ensures that rapid, consecutive events (like keystrokes or resizing a window) are combined into a single action, which saves resources and prevents performance lag.",
    },
    {
      question: "What is an Idempotency Key?",
      answer:
        "An idempotency key is a unique, client-generated identifier passed with an API request. It ensures that an action is executed only once, no matter how many times the exact same request is sent. This acts as a safety net to prevent duplicate actions (like double-charging a credit card) if a network glitch occurs.",
    },
    {
      question: "What is CRM (Customer Relationship Management)?",
      answer:
        "CRM is software used to manage a company's interactions with current and potential customers. It helps businesses track leads, sales, customer communication, support tickets, and customer history.",
    },
    {
      question: "What is ERP (Enterprise Resource Planning)?",
      answer:
        "ERP is software that integrates different business departments into a single system, such as Finance, HR, Inventory, Sales, Procurement, Manufacturing, and Payroll.",
    },
  ],
};
