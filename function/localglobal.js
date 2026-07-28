
let globalVar = "I am a Global Variable";

function showVariables() {
   
    let localVar = "I am a Local Variable";

    console.log("Inside Function:");
    console.log(globalVar);
    console.log(localVar);
}

showVariables();

console.log("\nOutside Function:");
console.log(globalVar);
console.log(localVar);
