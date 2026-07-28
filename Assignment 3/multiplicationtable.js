import promptSync from "prompt-sync";
const prompt = promptSync();

let num = Number(prompt("Enter number: "));

for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
}