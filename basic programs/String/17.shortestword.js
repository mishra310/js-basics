import PromptSync from "prompt-sync";
const prompt = PromptSync();
let str = prompt("Enter a string: ");

let words = str.split(" ");

let shortest = words[0];

for (let i = 1; i < words.length; i++) {

    if (words[i].length < shortest.length) {
        shortest = words[i];
    }
}

console.log("Shortest word: " + shortest);