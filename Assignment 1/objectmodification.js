let student = {
    name: "Shashank",
    age: 22
};

console.log("Original Object:");
console.log(student);

// Modify one property
student.age = 23;

console.log("After Modifying Age:");
console.log(student);

// Reassign the object
student = {
    name: "Rahul",
    age: 25
};

console.log("After Reassigning Object:");
console.log(student);