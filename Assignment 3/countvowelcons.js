import promptSync from "prompt-sync";

const prompt = promptSync();

let str = prompt("Enter a string: ").toLowerCase();

let vowels = 0;
let consonants = 0;

for (let ch of str) {
    if (ch >= 'a' && ch <= 'z') {
        if (
            ch === 'a' ||
            ch === 'e' ||
            ch === 'i' ||
            ch === 'o' ||
            ch === 'u'
        ) {
            vowels++;
        } else {
            consonants++;
        }
    }
}

console.log("Number of Vowels =", vowels);
console.log("Number of Consonants =", consonants);