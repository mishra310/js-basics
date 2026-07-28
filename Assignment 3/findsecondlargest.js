import promptSync from "prompt-sync";
const prompt = promptSync();

let a = Number(prompt("Enter first number: "));
let b = Number(prompt("Enter second number: "));
let c = Number(prompt("Enter third number: "));

if ((a > b && a < c) || (a > c && a < b))
    console.log("Second Largest =", a);
else if ((b > a && b < c) || (b > c && b < a))
    console.log("Second Largest =", b);
else
    console.log("Second Largest =", c);