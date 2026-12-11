const title = "My new post";
const body = "This is my first POST request.";

fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify({
        title: title,
        body: body,
        userId: 1
    })
})
    .then(res => {
        console.log(`Status: ${res.status}`);

        // Status 201 means Created.
        // The server successfully processed a request
        // to create a new resource.

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        return res.json();
    })
    .then(post => {
        console.log(post);
        console.log(`New post ID: ${post.id}`);
    })
    .catch(error => {
        console.log(error.message);
    });