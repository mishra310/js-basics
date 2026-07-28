import promptSync from "prompt-sync";

const prompt = promptSync();

let num = Number(prompt("Enter a number: "));
let reverse = 0;

while (num > 0) {
    let digit = num % 10;
    reverse = reverse * 10 + digit;
    num = parseInt(num / 10);
}

console.log("Reversed Number =", reverse);