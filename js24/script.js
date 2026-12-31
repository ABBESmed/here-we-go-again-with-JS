axios.get("https://jsonplaceholder.typicode.com/posts").then(res => {
    console.log(res.data);
}).catch(error => {
    console.log("error");
})



// METHOD 1: Using .then() and .catch()

function getPosts() {
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => {
            return res.json();
        })
        .then((data) => {
            console.log(data);
        })
        .catch((error) => {
            console.log("Error:", error);
        });
}

getPosts();


// METHOD 2: Using async / await

async function getPostsAsync() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");

        const data = await res.json();

        console.log(data);

    } catch (error) {
        console.log("Error:", error);
    }
}

getPostsAsync();
