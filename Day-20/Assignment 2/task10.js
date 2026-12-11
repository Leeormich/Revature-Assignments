const result = document.getElementById("result");

const baseURL = "https://jsonplaceholder.typicode.com";


async function fetchJSON(url) {
    const res = await fetch(url);

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }

    return res.json();
}

async function showDashboard(id) {
    if (!Number.isInteger(id) || id < 1 || id > 10) {
        result.textContent = "Enter a user ID between 1 and 10.";
        return;
    }

    result.textContent = "Loading...";

    const userURL = `${baseURL}/users/${id}`;
    const postsURL = `${baseURL}/posts?userId=${id}`;
    const todosURL = `${baseURL}/todos?userId=${id}`;

    try {
        console.time("Parallel");

        let user, posts, todos;

        try {
            [user, posts, todos] = await Promise.all([
                fetchJSON(userURL),
                fetchJSON(postsURL),
                fetchJSON(todosURL)
            ]);
        } finally {
            console.timeEnd("Parallel");
        }

        const titles = posts.slice(0, 3)
            .map(post => post.title);

        const completed = todos.filter(todo =>
            todo.completed === true
        ).length;

        result.textContent =
            `Name: ${user.name}\n` +
            `Company: ${user.company.name}\n` +
            `Number of posts: ${posts.length}\n\n` +
            `First three posts:\n${titles.join("\n")}\n\n` +
            `Todos: ${completed} of ${todos.length} completed`;

        console.time("Sequential");

        try {
            await fetchJSON(userURL);
            await fetchJSON(postsURL);
            await fetchJSON(todosURL);
        } finally {
            console.timeEnd("Sequential");
        }
        // Parallel: 137.60498046875 ms
        // Sequential: 114.087890625 ms

    } catch (error) {
        result.textContent = `Error loading dashboard: ${error.message}`;
    }
}

document.getElementById("load").addEventListener("click", () => {
    const id = Number(document.getElementById("userId").value);

    showDashboard(id);
});