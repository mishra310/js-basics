function makeCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

// Create a counter
let counter = makeCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Create another counter
let counter2 = makeCounter();

console.log(counter2()); // 1
console.log(counter2()); // 2


let counter3 = makeCounter();

console.log(counter3()); // 1
console.log(counter3()); // 2
