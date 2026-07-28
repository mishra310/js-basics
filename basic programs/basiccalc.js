import PromptSync from "prompt-sync";
const prompt = PromptSync();
// let num1 = parseFloat(prompt("Enter first number:"));
// let num2 = parseFloat(prompt("Enter second number:"));
// let operator = prompt("Enter operator (+, -, *, /, %):");

// let result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         break;

//     case "-":
//         result = num1 - num2;
//         break;

//     case "*":
//         result = num1 * num2;
//         break;

//     case "/":
//         if (num2 !== 0) {
//             result = num1 / num2;
//         } else {
//             result = "Division by zero is not allowed";
//         }
//         break;

//     case "%":
//         result = num1 % num2;
//         break;

//     default:
//         result = "Invalid operator";
// }

// console.log("Result:", result);

let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /, %):");

if (operator === "+") {
    console.log(num1 + num2);
} else if (operator === "-") {
    console.log(num1 - num2);
} else if (operator === "*") {
    console.log(num1 * num2);
} else if (operator === "/") {
    if (num2 !== 0) {
        console.log(num1 / num2);
    } else {
        console.log("Division by zero is not allowed");
    }
} else if (operator === "%") {
    console.log(num1 % num2);
} else {
    console.log("Invalid operator");
}