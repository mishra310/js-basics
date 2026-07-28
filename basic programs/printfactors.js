import PromptSync from "prompt-sync";
const prompt = PromptSync();
let num = parseInt(prompt("Enter the number:"));

for (let i = 2; i < num; i++) {
    if (num%i == 0) {
        console.log(i)
        
    }
    
}