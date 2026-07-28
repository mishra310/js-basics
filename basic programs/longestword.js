import PromptSync from "prompt-sync";
const prompt = PromptSync();
let str = prompt("Enter a string:");
let words = str.split(" ");

let longest = words[0];
//console.log(words);


for(let i = 1; i < words.length; i++){
    if(words[i].length > longest.length){
        longest = words[i];
    }
}

console.log("Longest Word:", longest);