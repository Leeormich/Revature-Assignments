function login(username) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!username.trim()) {
                reject(new Error("Username is required"));
            } else {
                resolve({ id: 1, name: username });
            }
        }, 500);
    });
}

function getCart(user) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Loading cart for ${user.name}`);

            resolve([
                { item: "Pen", price: 20, qty: 5 },
                { item: "Book", price: 350, qty: 2 }
            ]);
        }, 500);
    });
}

function placeOrder(cart) {
    return new Promise(resolve => {
        setTimeout(() => {
            const total = cart.reduce((sum, item) =>
                sum + item.price * item.qty, 0
            );

            const quantity = cart.reduce((sum, item) =>
                sum + item.qty, 0
            );

            resolve(`Receipt: ${quantity} items, total ${total}`);
        }, 500);
    });
}

function checkout(username) {
    return login(username)
        .then(user => {
            console.log(`Logged in as ${user.name}`);
            return getCart(user);
        })
        .then(cart => placeOrder(cart))
        .then(receipt => console.log(receipt))
        .catch(error => console.log(`Checkout failed: ${error.message}`));
}

// Run the second checkout after the first finishes.
checkout("Ravi").then(() => checkout(""));

// If login rejects, getCart() and placeOrder() are skipped.
// Execution moves directly to the .catch() block.