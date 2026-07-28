import PromptSync from "prompt-sync";
const prompt = PromptSync();

let num1 = parseInt(prompt("Enter first number: "));
let num2 = parseInt(prompt("Enter second number: "));

// let max = Math.max(num1, num2);
let max = num1 > num2 ? num1 : num2;

while (true) {
    if (max % num1 === 0 && max % num2 === 0) {
        console.log("LCM =", max);
        break;
    }
    max++;
}