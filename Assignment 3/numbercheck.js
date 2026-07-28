import promptSync from "prompt-sync";

const prompt = promptSync();

let num = Number(prompt("Enter a number: "));

if (num > 0) {
    console.log(num + " is a Positive number.");
}
else if (num < 0) {
    console.log(num + " is a Negative number.");
}
else {
    console.log("The number is Zero.");
}