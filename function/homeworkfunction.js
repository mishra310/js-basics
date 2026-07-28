// 1. Write a function *greet(userName)* that returns a greeting. If no name is passed, it should greet *"Guest"*.

// 2. Create a function *multiply(...numbers)* that multiplies any number of arguments and returns the result.

// 3. Declare a *global variable* and a *local variable* inside a function. Print both inside and outside the function to observe accessibility.

// 4. Write a function *makeCounter()* that returns a function which increments and returns a counter each time it is called.

// 5. Write a function with a *default parameter* and *rest parameters* that sums numbers, adding a default bonus.

// 6. Write a *closure* that stores user login attempts and increases a counter for each login.

// 7. Create a function that uses a *closure* to cache results of a calculation to improve performance.

// If you'd like, I can also provide *complete JavaScript solutions with explanations* for all 7 practice questions.


// Here is the text from the image in writing:

// Hands-On Practice
// Create an array of numbers and use map() to square each element.
// Given an array of numbers, use filter() to keep only even numbers.
// Use reduce() to find the sum of all elements in an array.
// Find the first number greater than 10 in an array using find().
// Combine filter() and map() to double all odd numbers in an array.
// Given an array of names, convert all names to uppercase using map().
// Use reduce() to find the largest number in an array.
// Given an array of objects with name and age, use map() to get an array of names of people older than 18.

//    create a module string implementation.js define 2 function finction 1 that counts the fequency of a character within a string function name 
//    characcter feq 2nd functiion that removes all the vowels form a string andreturns a string
//    call or use thsees function in main .js module for different strings
let people = [
    { name: "Shashank", age: 26 },
    { name: "Rahul", age: 17 },
    { name: "Amit", age: 22 },
    { name: "Neha", age: 16 }
];

let result = people
    .filter(function(person) {
        return person.age > 18;
    })
    .map(function(person) {
        return person.name;
    });

console.log(result);





