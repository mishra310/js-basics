let str1 = "waterbottle";
let str2 = "erbottlewat";

if (str1.length === str2.length && (str1 + str1).includes(str2)) {
    console.log("Rotation");
}
else {
    console.log("Not Rotation");
}