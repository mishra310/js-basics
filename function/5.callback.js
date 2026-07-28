function greet() {
    console.log("Welcome!");
}

function executes(callback) {
    callback();
}

executes(greet);