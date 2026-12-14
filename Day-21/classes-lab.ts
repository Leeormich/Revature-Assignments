export {};

// Task 1: A basic class
class Book{
    title: string;
    author: string;

    constructor(title: string, author: string){
        this.title = title;
        this.author = author;
    }

    getInfo(): string {
        return this.title + " by " + this.author;
    }
}

const book = new Book("TypeScript Basics", "Asha");
console.log("1.", book.getInfo());

// Task 2: Access modifiers and readonly
class LibraryMember{
    readonly memberId: string;
    private borrowedCount = 0;

    constructor(memberId: string){
        this.memberId = memberId;
    }

    borrow(): void {
        if (this.borrowedCount >= 3){
            console.log("2. Limit reached: you can borrow only 3 books");
        } else {
            this.borrowedCount++;
        }
    }

    getBorrowedCount(): number {
        return this.borrowedCount;
    }
}

const member = new LibraryMember("M-101");
member.borrow();
member.borrow();
member.borrow();
member.borrow();

console.log("2.", member.memberId, "has borrowed", member.getBorrowedCount());

// member.memberId = "M-102"; // Error: memberId is readonly.
// console.log(member.borrowedCount); // Error: borrowedCount is private.

// Task 3: Parameter properties
class Laptop{
    constructor(public brand: string, private price: number){}

    priceAfterDiscount(percent: number): number {
        return this.price - (this.price * percent / 100);
    }
}

const laptop = new Laptop("Dell", 50000);
console.log("3.", laptop.brand, "after 10% discount:", laptop.priceAfterDiscount(10));

// Task 4: Getters and setters
class Result{
    private _score = 0;

    set score(value: number){
        if (value < 0 || value > 100){
            console.log("4. Invalid score:", value);
        } else {
            this._score = value;
        }
    }

    get grade(): string {
        if (this._score >= 90){
            return "A";
        } else if (this._score >= 75){
            return "B";
        } else if (this._score >= 50){
            return "C";
        } else {
            return "F";
        }
    }
}

const result = new Result();
result.score = 120;
result.score = 82;
console.log("4. Grade:", result.grade);

// Task 5: Static members
class IdGenerator{
    static nextId = 1;

    static generate(): string {
        const id = "EMP-" + IdGenerator.nextId;
        IdGenerator.nextId++;
        return id;
    }
}

console.log("5.", IdGenerator.generate(), IdGenerator.generate(), IdGenerator.generate());

// Task 6: Inheritance with extends and super
class Employee{
    name: string;
    salary: number;

    constructor(name: string, salary: number){
        this.name = name;
        this.salary = salary;
    }

    describe(): string {
        return this.name + " earns ₹" + this.salary;
    }
}

class Manager extends Employee{
    teamSize: number;

    constructor(name: string, salary: number, teamSize: number){
        super(name, salary);
        this.teamSize = teamSize;
    }

    override describe(): string {
        return super.describe() + " and manages " + this.teamSize + " people";
    }
}

const employee = new Employee("Ravi", 40000);
const manager = new Manager("Meera", 90000, 5);

console.log("6.", employee.describe());
console.log("6.", manager.describe())

// Task 7: Abstract classes
abstract class Vehicle{
    name: string;

    constructor(name: string){
        this.name = name;
    }

    abstract wheels(): number;

    info(): string {
        return this.name + " has " + this.wheels() + " wheels";
    }
}

class Car extends Vehicle{
    wheels(): number {
        return 4;
    }
}

class Bike extends Vehicle{
    wheels(): number {
        return 2;
    }
}

const vehicles: Vehicle[] = [new Car("Swift"), new Bike("Pulsar")];

for (const vehicle of vehicles){
    console.log("7.", vehicle.info());
}

// const vehicle = new Vehicle("Test"); // Error: An abstract class cannot be instantiated.

// Task 8: Implementing an interface
interface Payable{
    pay(amount: number): string;
}

class UpiPayment implements Payable{
    private upiId: string;

    constructor(upiId: string){
        this.upiId = upiId;
    }

    pay(amount: number): string {
        return "Paid ₹" + amount + " using UPI (" + this.upiId + ")";
    }
}

class CardPayment implements Payable{
    private lastFourDigits: string;

    constructor(lastFourDigits: string){
        this.lastFourDigits = lastFourDigits;
    }

    pay(amount: number): string {
        return "Paid ₹" + amount + " using card ending " + this.lastFourDigits;
    }
}

const payments: Payable[] = [
    new UpiPayment("asha@okbank"),
    new CardPayment("4321")
];

for (const payment of payments){
    console.log("8.", payment.pay(500));
}

// An abstract class can contain fields, constructors, implemented methods and abstract methods that subclasses must implement. A class can only extend one class.
// An interface defines what properties and methods a class must have, but does not contain method implementations. A class can implement multiple interfaces.
