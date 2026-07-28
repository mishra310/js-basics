class Employee {
    calculateSalary() {}
}

class PermanentEmployee extends Employee {
    calculateSalary() {
        return 50000;
    }
}

class ContractEmployee extends Employee {
    calculateSalary() {
        return 30000;
    }
}

let emp1 = new PermanentEmployee();
let emp2 = new ContractEmployee();

console.log(emp1.calculateSalary());
console.log(emp2.calculateSalary());