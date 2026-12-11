const stock = { pen: 10, book: 3, bag: 0 }

function checkStock(item, qty) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (stock[item] >= qty) {
                resolve(`${qty} ${item}(s) available`);
            } else {
                reject(new Error(`Out of stock: ${item}`));
            }
        }, 1000);
    });
}

console.log("Checking stock...");

checkStock("pen", 5)
    .then(message => console.log(message))
    .catch(error => console.log(error.message))
    .finally(() => console.log("Stock check complete"));

checkStock("book", 4)
    .then(message => console.log(message))
    .catch(error => console.log(error.message))
    .finally(() => console.log("Stock check complete"));

checkStock("bag", 1)
    .then(message => console.log(message))
    .catch(error => console.log(error.message))
    .finally(() => console.log("Stock check complete"));

// "Checking stock..." prints immediately because Promises
// and setTimeout do not block the execution of the program.

// After one second, each Promise resolves or rejects.
// Then .then() or .catch() executes, followed by .finally().