//Assignment
//overdraft
//transfer between banks
//unique identity
//interest
//transactions history
//cashback
//spend and save

class Bank {
    protected balance:number;
    
    constructor(Balance:number) {
        this.balance = Balance;
    }
    
    getBalance():number {
        return this.balance;
    }
    
    deposit(amount:number): void {
        this.balance += amount;
    }
    
    withdraw(amount:number): void {
        if(amount <= this.balance) {
            this.balance -= amount;
        }
    }
}

class Savings extends Bank {
    
}

let bank = new Bank(1)

console.log(bank.getBalance())

interface Student {
    name: string;
    age: number;
}

interface Student {
    matricno: string;
    department: string;
}
