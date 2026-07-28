class Employee{
    constructor(name , id , basicSalary){
        this.name = name;
        this.id = id;
        this.basicSalary = basicSalary;
    }
    hra(){
        return this.basicSalary * 0.20;
    }
    da(){
        return this.basicSalary*0.10;
    }
    netSalary(){
        return this.basicSalary + this.hra() + this.da();
    }  
    getDetails() {
        return `Employee Name: ${this.name}, ID: ${this.id}, Basic Salary: ${this.basicSalary}`;
    }
    salarySlip() {
        console.log(`Employee: ${this.name} (ID: ${this.id})`);
        console.log(`Basic Salary: ${this.basicSalary}`);
        console.log(`HRA: ${this.hra()}`);
        console.log(`DA: ${this.da()}`);
        console.log(`Net Salary: ${this.netSalary()}`);
    } 
}



let emp = new Employee("Shashank", "001" , 25000);

// console.log(emp.hra());
// console.log(emp.da());
// console.log(emp.getDetails());
console.log(emp.salarySlip());
// console.log(emp.netSalary());



