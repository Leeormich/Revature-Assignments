class Employee{
    name;
    id;
    salary;

    constructor(name, id, salary){
        this.name = name;
        this.id = id;
        this.salary = salary;
    }

    displayDetails(){
        console.log(`Employee Name: ${this.name} | ID: ${this.id} | Salary: ${this.salary}`);
    }
}

class PermanentEmployee extends Employee{
    bonus;

    constructor(name, id, salary, bonus){
        super(name, id, salary);
        this.bonus = bonus;
    }

    displayDetails(){
        console.log(`Employee Name: ${this.name} | ID: ${this.id} | Salary: ${this.salary} | Bonus: ${this.bonus} | Total Salary: ${this.salary + this.bonus}`);
    }
}

let emp = new Employee("Sally", 154, 75000);
let permEmp = new PermanentEmployee("Jacob", 768, 70000, 10000);
emp.displayDetails();
permEmp.displayDetails();