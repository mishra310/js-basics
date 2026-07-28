import PromptSync from "prompt-sync";
const prompt = PromptSync();

let n = parseInt(prompt("Enter the value of n: "));

let a = 0;
let b = 1;

for (let i = 1; i <= n; i++) {
    console.log(a);

    let c = a + b;
    a = b;
    b = c;
}