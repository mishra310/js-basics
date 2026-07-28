function add(a,b) {
    return a + b;
}

function substract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function operate(a,b, operation) {
    return operation(a,b);
}

console.log(operate(10,5,add));
console.log(operate(10,5,substract));
console.log(operate(10,5,multiply));

