class Stack<T>{
    private items: T[];
    constructor(items: T[]){
        this.items = items;
    }
    push(item: T){
        this.items.push(item);
    }
    pop(): T | undefined{
        return this.items.pop();
    }
    display(){
        console.log(this.items);
    }
}

const numStack = new Stack<number>([1,5,6]);
const strStack = new Stack<string>(["Alice", "Jake", "Daniel"]);

numStack.push(2);
strStack.push("Rachel");

numStack.display();
strStack.display();

console.log(numStack.pop());
console.log(strStack.pop());