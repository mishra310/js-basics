import PromptSync from "prompt-sync";
const prompt = PromptSync();
let str = prompt("Enter a string: ");
let ch = prompt("Enter the character to remove: ");
let result = "";

for(let i = 0; i < str.length; i++){
    if(str[i] !== ch){
        result += str[i];
    }
}

console.log(result);