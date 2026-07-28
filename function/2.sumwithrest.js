export function sum(...number) {
    let total = 0;

    for (let num of number){
        total += num;
    }
    return total;
}
console.log(sum(10,20,30,40));


