import PromptSync from "prompt-sync";
const prompt = PromptSync();
let f_name = prompt("Enter the first name:");
let l_name = prompt("Enter the last name:");
let fullname = (`My first name is ${f_name} and last name is ${l_name}`);
console.log(fullname);