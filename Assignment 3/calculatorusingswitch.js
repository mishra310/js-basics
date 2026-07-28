import promptSync from "prompt-sync";

const prompt = promptSync();

console.log("===== Calculator Menu =====");
console.log("1. Addition");
console.log("2. Subtraction");
console.log("3. Multiplication");
console.log("4. Division");
console.log("5. Modulus");

let choice = Number(prompt("Enter your choice (1-5): "));

let num1 = Number(prompt("Enter first number: "));
let num2 = Number(prompt("Enter second number: "));

switch (choice) {
    case 1:
        console.log("Addition =", num1 + num2);
        break;

    case 2:
        console.log("Subtraction =", num1 - num2);
        break;

    case 3:
        console.log("Multiplication =", num1 * num2);
        break;

    case 4:
        if (num2 !== 0) {
            console.log("Division =", num1 / num2);
        } else {
            console.log("Error! Division by zero is not allowed.");
        }
        break;

    case 5:
        if (num2 !== 0) {
            console.log("Modulus =", num1 % num2);
        } else {
            console.log("Error! Modulus by zero is not allowed.");
        }
        break;

    default:
        console.log("Invalid choice! Please enter a number between 1 and 5.");
}