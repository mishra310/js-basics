// import PromptSync from "prompt-sync";
// const prompt = PromptSync();
// let str = prompt("Enter a string:");
// let upper = 0;
// let lower = 0;

// for(let i = 0; i < str.length; i++){
//     if(str[i] >= 'A' && str[i] <= 'Z'){
//         upper++;
//     }
//     else if(str[i] >= 'a' && str[i] <= 'z'){
//         lower++;
//     }
// }

// console.log("Uppercase:", upper);
// console.log("Lowercase:", lower);

import promptSync from "prompt-sync";

const prompt = promptSync();

let input = prompt("Enter a value (null, undefined, NaN, or any value): ");

let value;

if (input === "null") {
    value = null;
} else if (input === "undefined") {
    value = undefined;
} else if (input === "NaN") {
    value = NaN;
} else {
    value = input;
}

if (value === undefined) {
    console.log("The value is undefined.");
} else if (value === null) {
    console.log("The value is null.");
} else if (Number.isNaN(value)) {
    console.log("The value is NaN.");
} else {
    console.log("The value is:", value);
}