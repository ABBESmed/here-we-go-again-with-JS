let element = document.querySelector("div");
console.log(element);
console.log(element.children);
console.log(element.children[1]);
console.log(element.firstChild);
console.log(element.firstElementChild);
console.log(element.lastElementChild);

let button = document.querySelector("button");
let input = document.querySelector("input");

button.onclick = function (){
    console.log("click");
    alert("hi");
}

let run = document.getElementById("ith");
console.log(run.classList)

button.style.backgroundColor = "blue";

let divlet = document.querySelector(".let");
let p = document.createElement("p")
divlet.before(p);
divlet.after("mohammed");

let h2 = document.querySelector("h2").cloneNode(true);
let divr = document.querySelector(".rt");

divr.appendChild(h2);

run.addEventListener("click", click);
run.addEventListener("click", click1);

function click(){console.log("hello")};
function click1(){console.log("hello again")};

run.onclick = function (){
    let copy = run.cloneNode(true);
    copy.className = "clone";
    document.body.appendChild(copy);
}

document.addEventListener("click", function(e){
    if(e.target.className === "clone"){
        console.log("cloned");
    }
});