const orderJSON = '{"orderId": 1042, "customer": {"name": "Ravi", "city": "Pune"}, \
            "items": [{"item": "Pen", "price": 20, "qty": 5}, \
                      {"item": "Book", "price": 350, "qty": 2}, \
                      {"item": "Bag", "price": 900, "qty": 1}]}';


let parsedOrder = JSON.parse(orderJSON);
console.log(`Customer Name: ${parsedOrder.customer.name} | Customer City: ${parsedOrder.customer.city}`);

let items = parsedOrder.items.map(item => `${item.item} x ${item.qty} = ${item.price * item.qty}`);
console.log(items.join("\n"));

let total = parsedOrder.items.reduce((sum, item) => sum + item.price * item.qty, 0);
console.log(`Order Total: ${total}`);

parsedOrder.status = "PLACED";
console.log(JSON.stringify(parsedOrder, null, 2));