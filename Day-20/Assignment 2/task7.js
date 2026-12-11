const result = document.getElementById("result");

function getPost(id) {
    result.textContent = "Loading...";

    return fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(res => {
            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }

            return res.json();
        })
        .then(post => {
            result.textContent = `${post.title}\n\n${post.body}`;
        })
        .catch(error => {
            if (error.message === "HTTP 404") {
                result.textContent = "Post not found (404)";
            } else {
                result.textContent = `Error: ${error.message}`;
            }
        });
}

document.getElementById("load").addEventListener("click", () => {
    const id = document.getElementById("postId").value;

    getPost(id);
});

// fetch() rejects when a network or request failure occurs.
// A 404 is still a valid HTTP response received from the server.
// Therefore, we must manually check res.ok and throw an error.