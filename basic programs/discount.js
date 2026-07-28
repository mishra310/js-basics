import PromptSync from "prompt-sync";//ES6 modules
const prompt = PromptSync();
let amount= parseFloat(prompt("Enter the amount:"));
let discount= parseFloat(prompt("Enter the discount:"));

    if (amount>=1000) {
    console.log(amount-amount*discount/100);
    
}