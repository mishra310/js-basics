const student ={
    class: "SDET",
    Subject: "QA",
    Name: "Saurav",
    Age: "24"
};
//1. freez object and test modification
//Object.freeze(student);

// student.Name = "shashank";
// student.Age= "26";

// console.log(student);
//2. Seal object and test property

//Object.seal(student)

//student.Age = "30";
//student.lastname = "mishra";

//console.log(student)


//3. Extract properties using destructuring.
// const {Name,Age}= student;
// console.log(Name);
// console.log(Age);

//4.Use default values in destructuring

const {Name,Age, salary= 30000, address = "Chandigarh"}= student;
console.log(Name);
console.log(Age);
console.log(salary);
console.log(address);

