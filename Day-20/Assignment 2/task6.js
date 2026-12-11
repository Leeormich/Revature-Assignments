const result = document.getElementById("result");

function loadUsers() {
    result.textContent = "Loading...";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            return response.json();
        })
        .then(users => {
            result.textContent = "";

            users.forEach(user => {
                const card = document.createElement("div");
                card.className = "card";

                const name = document.createElement("h3");
                name.textContent = user.name;

                const email = document.createElement("p");
                email.textContent = user.email;

                const city = document.createElement("p");
                city.textContent = user.address.city;

                card.append(name, email, city);

                result.appendChild(card);
            });
        })
        .catch(error => {
            result.textContent = `Error loading users: ${error.message}`;
        });
}

document.getElementById("load")
    .addEventListener("click", loadUsers);