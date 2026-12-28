/*let y = setTimeout(function (){
    console.log("hello");
    alert("yoo");
    confirm("accept");
}, 3000);

clearTimeout(y);*/

/*let y = setInterval(function (){
    console.log("hello");
    alert("yoo");
    confirm("accept");
}, 3000);
clearInterval(y);*/
let google = document.querySelector("#google");
let youtube = document.querySelector("#youtube");

google.addEventListener("click", () => {
    window.open("https://google.com", "_blank");
});

youtube.addEventListener("click", () => {
    window.open("https://youtube.com", "_blank");
});

/*window.onscroll = function (){
    if(window.scrollX >= 500){
        console.log(window.scrollX);
        console.log("hi");
    }
};*/

window.onscroll = function (){
    if(window.scrollY >= 500){
        console.log(window.scrollY);
        console.log("hiiiiii");
    }
};

window.localStorage.setItem("color" , "green");

// to remove this key and value we use window.localStorage.removeItem("color"); and there is also window.localStorage.clear(); clear() removes everything stored in localStorage for your website.

document.body.style.backgroundColor = window.localStorage.getItem("color");
console.log(window.localStorage.key(0));


// sessionStorage stores data in the browser until the tab's session ends.

// Store data
window.sessionStorage.setItem("username", "Mohammed");

// Get data
window.sessionStorage.getItem("username");

// Remove one item
window.sessionStorage.removeItem("username");

// Remove everything
window.sessionStorage.clear();