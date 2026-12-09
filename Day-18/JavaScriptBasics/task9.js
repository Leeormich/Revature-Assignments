class Student{
    #name;
    #rollNo;
    #marks;

    constructor(name, rollNo, marks){
        this.#name = name;
        this.#rollNo = rollNo;
        this.#marks = marks;
    }

    getAverage(){
        return this.#marks.reduce((a, b) => a + b) / this.#marks.length;
    }

    getDetails(){
        return `Student Name: ${this.#name} | Roll Number: ${this.#rollNo} | Marks: ${this.#marks}`
    }
}

let stu = new Student("William", 5, [75, 93, 88]);
console.log(`${stu.getDetails()} | Average Marks: ${stu.getAverage()}`);