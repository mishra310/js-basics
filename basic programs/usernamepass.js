import PromptSync from "prompt-sync";
const prompt = PromptSync();
let username = prompt("Enter Username:");
let password = prompt("Enter Password:");

let validUsername = "admin";
let validPassword = "12345";

if (username === validUsername && password === validPassword) {
    console.log("Login Success");
} else {
    console.log("Login Failure");
}