function checkAge(Age) {
    if (Age < 0) {
        throw new RangeError("Age can not be negative");
    }

    if (typeof Age !== "number") {
        throw new TypeError("Age must be a number");
    }

    return true;
}

try {
    checkAge("twenty");
} catch (err) {
    console.log("Error:", err.name, "-", err.message);

}


