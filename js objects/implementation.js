const tester ={
    name: "riya",
    role: "SDET",  
    height: "high"


};

const keys=Object.keys(tester);
console.log(keys);

const values = Object.values(tester)
console.log(values);

const entries = Object.entries(tester)
console.log(entries);


const fromEntries = Object.fromEntries(entries)
console.log(fromEntries);

fromEntries.forEach(([keys , values]) => {
    console.log(`${keys} , ${values}`)});
