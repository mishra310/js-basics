let name= "shashank";
let countVowel=0;
let countConsonant=0;
for(let i=0; i<name.length; i++){
    let char= name[i].toLowerCase();
    if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
        countVowel++;
    } else {
        countConsonant++;
    }
}
console.log("Number of vowels: " + countVowel);
console.log("Number of consonants: " + countConsonant);