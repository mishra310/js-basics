// input and Check if a number i prime or not
import PromptSync from "prompt-sync";
const prompt = PromptSync();
let num = parseInt(prompt("Enter the number:"));
let isPrime = true;

if (num <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log("Prime Number");
} else {
    console.log("Not a Prime Number");
}
    // for(let i = 2; i < num; i++){
    //     if(num%i===0){
    //         console.log("not prime")
    //     }
    //     else{
    //         console.log("prime number")
    //     }
    // }