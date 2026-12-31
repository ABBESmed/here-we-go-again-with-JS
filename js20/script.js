let request = new XMLHttpRequest();

request.open("GET", "https://jsonplaceholder.typicode.com/posts");
request.send();
request.responseType = "json";
request.onload = function(){
    let posts = request.response
    for(post of posts){
        console.log(post.title);
        console.log(post.body);
    }
}