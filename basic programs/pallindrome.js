import PromptSync from "prompt-sync";
const prompt = PromptSync();
let num = parseInt(prompt("Enter the number:"))
let original =num;
let reverse = 0;
while (num > 0) {
    let digit= num % 10;
    reverse = (reverse*10) + digit;
    num= parseInt(num/10);
}
console.log(reverse);
num = reverse;
if(original === reverse){
    console.log("Number is pallindrome");
}
else{
    console.log("Number is not pallindrome")
};