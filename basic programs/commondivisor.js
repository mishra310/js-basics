import PromptSync from "prompt-sync";
const prompt = PromptSync();
let num1 = parseInt(prompt("Enter first the number:"));
let num2 = parseInt(prompt("Enter second the number:"));

for (let i = 1; i <= (num1, num2); i++) {
    if (num1 % i === 0 && num2 % i === 0) {
        console.log(i);
    }
}