import promptSync from "prompt-sync";

const prompt = promptSync();

let principal = Number(prompt("Enter Principal Amount: "));
let rate = Number(prompt("Enter Rate of Interest: "));
let time = Number(prompt("Enter Time (in years): "));

let simpleInterest = (principal * rate * time) / 100;

console.log("Simple Interest =", simpleInterest);