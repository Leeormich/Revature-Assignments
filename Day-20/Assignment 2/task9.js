const result = document.getElementById("result");
const loading = document.getElementById("loading");

async function getPostAsync(id) {
    loading.hidden = false;
    result.textContent = "";

    try {
        const res = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${id}`
        );

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        const post = await res.json();

        result.textContent = `${post.title}\n\n${post.body}`;

    } catch (error) {
        if (error.message === "HTTP 404") {
            result.textContent = "Post not found (404)";
        } else {
            result.textContent = `Error: ${error.message}`;
        }

    } finally {
        loading.hidden = true;
    }
}


async function loadPosts() {
    const ids = [1, 2, 3];

    try {
        for (const id of ids) {
            const res = await fetch(
                `https://jsonplaceholder.typicode.com/posts/${id}`
            );

            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }

            const post = await res.json();

            result.textContent = post.title;
        }

    } catch (error) {
        console.log(error.message);
    }
}

document.getElementById("load").addEventListener("click", () => {
    const id = document.getElementById("postId").value;

    getPostAsync(id);
});

document.getElementById("sequence")
    .addEventListener("click", loadPosts);