import PromptSync from "prompt-sync";
const prompt = PromptSync();
let num = parseInt(prompt("Enter a number:"));
let factorial = 1;

for (let i = 1; i <= num; i++) {
    factorial = factorial * i;
}

console.log("Factorial =", factorial);