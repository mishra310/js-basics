import PromptSync from "prompt-sync";//ES6 modules
const prompt = PromptSync();
let alphabet = prompt("Enter the alphabet");
if (!alphabet || alphabet.length !== 1) {
    console.log("Please enter a single letter.");
} else {
    alphabet = alphabet.toLowerCase();
    if (alphabet.length ==1 && alphabet >= 'a' && alphabet <= 'z' && (alphabet === "a" || alphabet === "e" || alphabet === "i" || alphabet === "o" || alphabet === "u")) {
        console.log("This is a vowel");
    } else {
        console.log("This is a consonant");
    }
}