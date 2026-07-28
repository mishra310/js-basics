const student ={
    class: "SDET",
    Subject: "QA",
    Name: "Saurav",
    Class: "Sdet"

};
// const entries = Object.entries(student)
// console.log(entries);

// const fromEntries = Object.fromEntries(entries)
// console.log(fromEntries);

// fromEntries.forEach(([keys , values]) => {console.log(`${keys} , ${values}`)});


//2. update property and print the updated objecct

student.class= "dev";
console.log(student);

//3. Delete propertry of the object and verify
 delete student.Subject
 console.log(student);
 
 console.log(Object.hasOwn(student,"Subject"));
 
 //4.count the number of keys
const count = Object.keys(student).length

console.log(count);

for(let count in student){
    count++;
}

console.log(count);


 //5.check if given key exist 

 console.log("Subject" in student);
 console.log("Name" in student);
 
 
 // 6. Clone an object uaing spread operator using object.assign

 const clonedObject= { Birthday: "27October", ...student };

 //Object.assign is a static method that copies all the properties of one or more target objects
const taregt =Object.assign(clonedObject);
console.log(taregt);

//7. Demonstrate reference and copy behaviour in objects.
//8. Print all the values of an object.

const values = Object.values(taregt);
console.log(values);

//9.Merge two objects using overlapping keys

const newObject={...student,...clonedObject, Age: "24"}
console.log(newObject);

const reverse = {...clonedObject,...student,...newObject}
console.log(reverse);
