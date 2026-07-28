import PromptSync from "prompt-sync";//ES6 modules
const prompt = PromptSync();
let number= parseInt( +prompt("ENter number"));
if(number>=10 && number<=50 && number%2==0){
  console.log("Number is valid and even");
}
else
{console.log("Number is invalid and odd");}