import PromptSync from "prompt-sync";
const prompt = PromptSync();
let a = parseInt(prompt("Enter first number:"));
let b = parseInt(prompt("Enter second number:"));
let c = parseInt(prompt("Enter third number:"));

let largest = (a >= b && a >= c)
    ? a
    : (b >= a && b >= c)
        ? b
        : c;

console.log("Largest number is:", largest);