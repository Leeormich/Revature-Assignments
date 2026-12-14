export {};

// Task 1: Default numbering
enum Direction{
    Up,
    Down,
    Left,
    Right
}

console.log("1.", Direction.Up, Direction.Down, Direction.Left, Direction.Right);

// Task 2: Setting your own numbers
enum Priority{
    Low = 1,
    Medium,
    High
}

enum HttpStatus{
    OK = 200,
    NotFound = 404,
    ServerError = 500
}

console.log("2.", Priority.Low, Priority.Medium, Priority.High, "|", HttpStatus.NotFound);

// Task 3: Reverse mapping
console.log("3.", Direction[2]);

const savedPriority = 3;
console.log("3. Saved value 3 means:", Priority[savedPriority]);

// Task 4: Using a numeric enum in a function
function isUrgent(priority: Priority): boolean {
    if (priority >= Priority.High){
        return true;
    } else {
        return false;
    }
}

console.log("4.", isUrgent(Priority.Low), isUrgent(Priority.High));

// isUrgent("High"); // Error: A string cannot be passed as a Priority.

// Task 5: A string enum
enum OrderStatus{
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED"
}

let status: OrderStatus = OrderStatus.Pending;
status = OrderStatus.Shipped;
console.log("5.", status);

// status = "SHIPPED"; // Error: A raw string cannot be assigned to OrderStatus.

// Task 6: A switch over a string enum
function getMessage(s: OrderStatus): string {
    switch (s){
        case OrderStatus.Pending:
            return "Your order is being prepared";
        case OrderStatus.Shipped:
            return "Your order is on the way";
        case OrderStatus.Delivered:
            return "Your order has arrived";
    }
}

console.log("6.", getMessage(OrderStatus.Shipped));

// Task 7: Listing the values
console.log("7.", Object.values(OrderStatus));
console.log("7.", Object.keys(Direction));
console.log("7.", Object.keys(Direction).filter(key => isNaN(Number(key))));

// Task 8: Checking a plain string
function toOrderStatus(input: string): OrderStatus | undefined {
    for (const value of Object.values(OrderStatus)){
        if (input === value){
            return value;
        }
    }
    return undefined;
}

console.log("8.", toOrderStatus("DELIVERED"), toOrderStatus("LOST"));

// Use numeric enums when values need to be compared or ordered, such as priorities, or when stored numbers need to be mapped back to their names.
// Use string enums when values should be readable in logs or API responses, such as order statuses.