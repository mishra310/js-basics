import promptSync from "prompt-sync";
const prompt = promptSync();

let rows = Number(prompt("Enter rows: "));

for (let i = 1; i <= rows; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }

    console.log(pattern);
}