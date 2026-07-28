import PromptSync from "prompt-sync";
const prompt = PromptSync();

let str = prompt("Enter a string: ");
let words = str.split(" ");
let result = "";

for(let i = words.length - 1; i >= 0; i--){
    result += words[i] + " ";
    
}

console.log(result);


