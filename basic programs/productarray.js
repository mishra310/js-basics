//Give an array of numbers and return a new array where each element if 
// the product of other except itself.

let arr = [2,3,4,]
let result = [];

for (let i = 0;i< arr.length;i++) {
    let product = 1;

    for(let j = 0; j< arr.length; j++){
        if(i !==j){
            product *= arr[j];

        }
}
    result.push(product);

}

console.log(result);
