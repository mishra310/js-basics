let str = "abc def";
let unique = true;

for (let i = 0; i < str.length; i++) {

    for (let j = i + 1; j < str.length; j++) {

        if (str[i] === str[j]) {
            unique = false;
        }
    }
}

if (unique) {
    console.log("Unique Characters");
}
else {
    console.log("Duplicate Characters Found");
}