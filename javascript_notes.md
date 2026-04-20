# 📚 JavaScript Fundamentals Master Notes
**Author, Curator & Source:** Gautam Singh

---

## 📑 Topic-Wise Index

### I. Core Basics & Data Storage
*   [1. JavaScript Variables](#-1-javascript-variables)
*   [2. Primitive Data Types](#-2-primitive-data-types)
*   [3. Non-Primitive Data Types (Reference Types)](#-3-non-primitive-data-types-reference-types)

### II. Logic & Control Flow
*   [4. JavaScript Operators](#-4-javascript-operators)
*   [5. Control Statements in JavaScript](#-5-control-statements-in-javascript)

### III. In-Built Data Structures
*   [6. Arrays & Lists](#-6-arrays--lists)
*   [7. Strings & String Methods](#-7-strings--string-methods)

### IV. Functional & Object-Oriented Programming
*   [8. Functions (Deep Dive)](#-8-functions-deep-dive)
*   [9. Objects & OOP (Object-Oriented Programming)](#-9-objects--oop-object-oriented-programming)

### V. Advanced Operations & Web API
*   [10. Asynchronous JavaScript](#-10-asynchronous-javascript)
*   [11. Error and Exception Handling](#-11-error-and-exception-handling)
*   [12. DOM Manipulation & Events](#-12-dom-manipulation--events)
*   [13. Advanced Concepts](#-13-advanced-concepts)

---

## 📦 1. JavaScript Variables
Variables act as containers to store data that you can reuse or update throughout your program. You can declare variables in JavaScript using three main keywords:

*   **`var` Keyword:** 
    *   **Scope:** Function-scoped or globally-scoped.
    *   **Behavior:** Variables declared with `var` can be updated and re-declared within their scope.
    *   *Example:* `var n = 5; n = 20;` 
*   **`let` Keyword:** 
    *   **Scope:** Block-scoped (introduced in ES6).
    *   **Behavior:** The value can be updated, but you *cannot* re-declare a `let` variable in the same scope. This makes it safer than `var`.
    *   *Example:* `let n = 10; n = 20;`
*   **`const` Keyword:**
    *   **Scope:** Block-scoped.
    *   **Behavior:** Used to declare variables whose values *cannot* be reassigned once set (they remain constant). 
    *   *Example:* `const n = 100;` (Trying to do `n = 200` later will throw an error).

---

## 🧩 2. Primitive Data Types
Primitive data types represent single, simple values. They are immutable (the value itself cannot be changed).

1.  **Number:** Used for all numerical values, including both whole integers and decimals.
    *   *Example:* `let age = 42; let pi = 3.14;`
2.  **String:** Represents textual data, always enclosed within single (`'`) or double (`"`) quotes.
    *   *Example:* `let s = "Hello, World!";`
3.  **Boolean:** Represents a logical entity and can only have one of two values: `true` or `false`.
    *   *Example:* `let isValid = true;`
4.  **Undefined:** The default value automatically assigned to a variable that has been declared but not yet given any value.
    *   *Example:* `let notAssigned;` (its value is `undefined`)
5.  **Null:** Represents the intentional, explicit absence of any object value. It means "nothing" or "empty".
    *   *Example:* `let empty = null;`
6.  **Symbol:** A unique and immutable value. Used primarily to create unique keys for objects to prevent naming collisions.
    *   *Example:* `let sym = Symbol('unique');`
7.  **BigInt:** Built for safely storing and operating on massive integers that exceed the safe limit of standard Numbers (`Number.MAX_SAFE_INTEGER`).
    *   *Example:* `let hugeNum = 12345678901234567890n;`

---

## 🧱 3. Non-Primitive Data Types (Reference Types)
Non-primitive data types are essentially objects. They can store complex data structures, including multiple values or collections. 

1.  **Object:** A structure that holds data in key-value pairs. Think of it as a dictionary.
    *   *Example:* `let user = { name: "Amit", age: 25 };`
2.  **Array:** A special type of object used to store an ordered list of multiple values within a single variable. Elements are ordered by their index number.
    *   *Example:* `let colors = ["red", "green", "blue"];`
3.  **Function:** A reusable block of code designed to perform a specific task when called (invoked). In JavaScript, functions are also considered objects.
    *   *Example:* `function greet() { console.log("Hello"); }`

## 💡 Quirks & Special Cases
*   **`null` vs `undefined`:** While both represent "empty" concepts, `null === undefined` is `false`. `null` is an assigned empty value, whereas `undefined` means a variable was merely declared.
*   **Comparisons:** 
    *   `[] === []` is `false` because they are unique objects with different memory setups.
    *   `true == 1` is `true` because of type coercion, but `true === 1` is `false` strictly.

---

## ➕ 4. JavaScript Operators
Operators are symbols used to perform operations on values and variables. JavaScript includes several types of operators:

1.  **Arithmetic Operators:** Used to perform mathematical calculations.
    *   *Examples:* `+` (Addition), `-` (Subtraction), `*` (Multiplication), `/` (Division), `%` (Modulus/Remainder), `++` (Increment), `--` (Decrement).
    *   *Code:* `let sum = 10 + 5; // 15`

2.  **Assignment Operators:** Used to assign values to JavaScript variables.
    *   *Examples:* `=` (Assign), `+=` (Add and assign), `-=` (Subtract and assign).
    *   *Code:* `let x = 10; x += 5; // x is now 15`

3.  **Comparison Operators:** Used to determine equality or difference between variables or values. They return a boolean (`true` or `false`).
    *   *Examples:* `==` (Equal to), `===` (Strictly equal to - checks value & type), `!=` (Not equal to), `>`, `<`, `>=`, `<=`.
    *   *Code:* `10 > 5 // returns true`

4.  **Logical Operators:** Used to determine the logic between variables or values.
    *   *Examples:* `&&` (Logical AND), `||` (Logical OR), `!` (Logical NOT).
    *   *Code:* `(5 > 3 && 2 < 4) // returns true`

---

## 🔀 5. Control Statements in JavaScript
Control statements manage the flow of how your code is executed, enabling logic and decision-making within your programs. 

### Conditional Statements
Used to perform different actions based on different conditions.

1.  **`if`, `else if`, and `else`:** Executes blocks of code depending on whether conditions are `true` or `false`.
    ```javascript
    let hour = 14;
    
    if (hour < 12) {
        console.log("Good Morning");
    } else if (hour < 18) {
        console.log("Good Afternoon");
    } else {
        console.log("Good Evening");
    }
    // Output: Good Afternoon
    ```

2.  **`switch` Statement:** Used to perform different actions based on many different conditions. It evaluates an expression and matches it against cases.
    ```javascript
    let day = 3;
    let dayName;

    switch (day) {
        case 1: dayName = "Monday"; break;
        case 2: dayName = "Tuesday"; break;
        case 3: dayName = "Wednesday"; break;
        default: dayName = "Invalid Day";
    }
    console.log(dayName); // Output: Wednesday
    ```

### Looping Statements
Used to run the same block of code multiple times, each time with a different value or until a condition is met.

1.  **`for` Loop:** Loops through a block of code a specified number of times.
    ```javascript
    for (let i = 0; i < 3; i++) {
        console.log("Iteration " + i);
    }
    // Output: Iteration 0, Iteration 1, Iteration 2
    ```

2.  **`while` Loop:** Loops through a block of code as long as a specified condition is `true`.
    ```javascript
    let i = 0;
    while (i < 3) {
        console.log("While Loop " + i);
        i++;
    }
    // Output: While Loop 0, While Loop 1, While Loop 2
    ```

---

## 🗂️ 6. Arrays & Lists
In JavaScript, there is no generic `List` built-in data structure like in Java or Python. Instead, **Arrays** natively serve the purpose of dynamic lists. They are special variable objects used to store multiple values.

### Arrays (The Standard "List")
```javascript
let fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits[0]); // "Apple"
```
Because JavaScript arrays are dynamic, they automatically shrink and grow, functioning exactly like dynamic lists in other programming languages.

### Common Array Methods (List Operations)
*   **`.push(item)`**: Adds an item to the end of an array/list.
*   **`.pop()`**: Removes the last item from an array.
*   **`.shift()`**: Removes the first item from an array.
*   **`.unshift(item)`**: Adds an item to the beginning of an array.
*   **`.map()`**: Creates a new array populated with the results of calling a provided function on every element.
*   **`.filter()`**: Creates a shallow copy of a portion of a given array, filtered down to just the elements that pass the test implemented by the provided function.

### Built-in List-Like Objects
While standard Arrays handle most list operations, JavaScript also interfaces with "Array-like" lists:
1.  **`NodeList`**: Returned by DOM methods like `document.querySelectorAll()`. It looks like a list array but lacks standard methods like `.map()` or `.filter()` unless converted via `Array.from(nodeList)`.
2.  **`LinkedList`**: Not a built-in type, but often implemented manually in JavaScript using Object nodes linking to one another for specific data structure needs.

---

## 🔤 7. Strings & String Methods
Strings are used to store and manipulate text.

```javascript
let text = "Hello World";
```

### Common String Methods
*   **`.length`**: Returns the length of the string.
*   **`.slice(start, end)`**: Extracts a part of a string and returns a new string.
*   **`.toUpperCase()`** & **`.toLowerCase()`**: Converts the string casing.
*   **`.split(separator)`**: Splits a string into an array of substrings.

---

## 🛠️ 8. Functions (Deep Dive)
Functions are reusable blocks of code. JavaScript provides multiple ways to define them.

1.  **Function Declaration:** Standard way to declare functions using the `function` keyword.
    ```javascript
    function add(a, b) {
        return a + b;
    }
    ```
2.  **Function Expression:** A function can also be defined inside an expression (often anonymous).
    ```javascript
    const multiply = function(a, b) { return a * b; };
    ```
3.  **Arrow Functions (ES6):** A more concise syntax for writing function expressions.
    ```javascript
    const subtract = (a, b) => a - b;
    ```
4.  **Higher-Order Functions:** Functions that operate on other functions, either by taking them as arguments or by returning them (e.g., `.map()`, `.filter()`).

---

## 🏗️ 9. Objects & OOP (Object-Oriented Programming)
JavaScript is deeply object-based. Object-Oriented Programming principles help structure code.

1.  **Objects:** Collections of properties (key-value pairs).
    ```javascript
    const car = {
        make: "Toyota",
        start() { console.log("Engine started"); }
    };
    ```
2.  **Classes & Constructors (ES6):** Syntactical sugar to establish templates for creating objects.
    ```javascript
    class Person {
        constructor(name) {
            this.name = name;
        }
        greet() {
            console.log("Hi, " + this.name);
        }
    }
    let p = new Person("John");
    p.greet();
    ```

---

## ⏳ 10. Asynchronous JavaScript
Asynchronous code allows JavaScript to perform long network requests without blocking the main thread execution (Event Loop).

1.  **Callbacks:** Originally, functions passed as arguments to other functions to be executed later. This can lead to "Callback Hell".
2.  **Promises:** Represents the eventual completion (or failure) of an asynchronous operation and its resulting value (`.then()`, `.catch()`).
3.  **Async/Await:** Syntactic sugar built on top of promises, allowing asynchronous code to look and behave more like synchronous code.
    ```javascript
    async function fetchData() {
        try {
            let response = await fetch('url');
            let data = await response.json();
            console.log(data);
        } catch (error) {
            console.error(error);
        }
    }
    ```

---

## ⚠️ 11. Error and Exception Handling
Handling errors gracefully is crucial for robust applications.

*   **`try...catch` Block:**
    ```javascript
    try {
        // Code that may throw an error
        nonExistentFunction();
    } catch (error) {
        console.error("An error occurred:", error.message);
    } finally {
        console.log("This runs regardless of error outcome.");
    }
    ```
*   **Throwing Custom Errors:** You can use the `throw` statement to create custom error conditions.

---

## 🌐 12. DOM Manipulation & Events
The Document Object Model (DOM) is an API that represents a web page as a hierarchical tree of objects. JavaScript can manipulate the DOM to dynamically change the web page.

1.  **Selecting Elements:** `document.getElementById()`, `document.querySelector()`.
2.  **Modifying Elements:** Changing text (`.innerText`), HTML (`.innerHTML`), or styles (`.style`).
3.  **Event Listeners:** Making elements interactive.
    ```javascript
    document.getElementById("myBtn").addEventListener("click", function() {
        alert("Button was clicked!");
    });
    ```

---

## 🧠 13. Advanced Concepts
Some foundational concepts that make JavaScript unique:

1.  **Scope:** Dictates the accessibility of variables (Global, Function/Local, Block scope).
2.  **Hoisting:** JavaScript's default behavior of moving declarations (not initializations) to the top of the current scope before execution. (This is why you can call a function before it is declared in the code).
3.  **Closure:** A feature where an inner function has access to the outer (enclosing) function's variables, even after the outer function has returned.
