class BankAccount {
    constructor(name, balance) {
        this.name = name;
        this.balance = balance;
    }
    deposit(amount) {
        this.balance += amount;
    }
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
        } else {
            console.log("Inssufficiant balance");
        }
    }
    displayBalance() {
        console.log(`${this.name}: ${this.balance}`);

    }
}

let acc = new BankAccount("shashank", 10000);
let acc1 = new BankAccount("ruchi", 50000);

acc.deposit(20000);
acc1.deposit(50000);

acc.displayBalance();
acc.withdraw(500000);