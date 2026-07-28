//module.exports= {characterFeq,removeVowels};
export function characterFeq(str, ch) {
    let count = 0;

    for (let char of str) {
        if (char === ch) {
            count++;
        }
    }

    return count;
}
//console.log(characterFeq("shashank","a"));




export function removeVowels(str) {
    let result = "";

    for (let char of str) {
        if (!"aeiouAEIOU".includes(char)) {
            result += char;
        }
    }

    return result;
}




// function characterFeq(str, ch) {
//     let count = 0;

//     for (let char of str) {
//         if (char === ch) {
//             count++;
//         }
//     }

//     return count;
// }
// //console.log(characterFeq("shashank","a"));




// function removeVowels(str) {
//     let result = "";

//     for (let char of str) {
//         if (!"aeiouAEIOU".includes(char)) {
//             result += char;
//         }
//     }

//     return result;
// }
