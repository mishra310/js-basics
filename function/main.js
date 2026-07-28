// import { sum } from "./2.sumwithrest.js";
// import { characterFeq, removeVowels } from "./stringImplementation.js";

// let str = "JavaScript";

// console.log(characterFeq(str, "a"));


// console.log(removeVowels(str));

// console.log(sum(10,20,30,40,40));



// // const {characterFeq,removeVowels} = require("./stringimplementation");

// // console.log(characterFeq("shashank","s"));
// // console.log(removeVowels("shashank"));




class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Dog extends Animal {
    constructor(name, breed) {
       // super(name);
       this.name = name;
        this.breed = breed;
    }
}

let d = new Dog("Tommy", "Labrador");

