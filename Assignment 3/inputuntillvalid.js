import promptSync from "prompt-sync";
const prompt = promptSync();

let num;

do {
    num = Number(prompt("Enter number (1-100): "));
} while (num < 1 || num > 100);

console.log("Valid Number =", num);