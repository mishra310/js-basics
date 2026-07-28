import PromptSync from "prompt-sync";
const prompt = PromptSync();
let str = prompt("Enter a string:");
let target = prompt("Enter a character:");
let count = 0;

for(let i = 0; i < str.length; i++){
    if(str[i] === target){
        count++;
    }
}

console.log("Frequency:", count);