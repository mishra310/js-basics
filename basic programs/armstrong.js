import PromptSync from "prompt-sync";
const prompt = PromptSync();

let num = parseInt(prompt("Enter a number: "));
let original = num;
let sum = 0;

while (num > 0) {
    let digit = num % 10;
    sum = sum + (digit ** 3);
    num = parseInt(num / 10);
}

if (sum === original) {
    console.log("Armstrong Number");
} else {
    console.log("Not an Armstrong Number");
}