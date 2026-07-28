import promptSync from "prompt-sync";
const prompt = promptSync();

const USERNAME = "admin";
const PASSWORD = "1234";

let success = false;

for (let i = 1; i <= 3; i++) {

    let username = prompt("Enter Username: ");
    let password = prompt("Enter Password: ");

    if (username === USERNAME && password === PASSWORD) {
        console.log("Login Successful");
        success = true;
        break;
    } else {
        console.log(`Invalid Credentials. Attempts Left: ${3 - i}`);
    }
}

if (!success) {
    console.log("Account Locked");
}