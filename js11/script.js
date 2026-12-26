let myh1 = document.getElementById("myh1");
let myp = document.getElementsByClassName("myp");
let myh2 = document.getElementsByTagName("h2");

let myh3 = document.querySelector("h3");
let myh3all = document.querySelectorAll("h3");
let myh4 = document.querySelector("#myh4");

let myh5 = document.querySelector(".myh5");

let buton = document.querySelectorAll("button");
myh1.innerHTML = "hello mohammed";
myh1.innerHTML = "<h6>h5562</h6>";
myh1.textContent  = "<h6>h5562</h6>";
console.log(buton);
console.log(document.getElementById("myh1"));
console.log(myh1);
console.log(myp);
console.log(myp[0]);
console.log(myh2);
console.log(myh2[0]);
console.log(myh3);
console.log(myh3all);
console.log(myh3all[1]);
console.log(myh4);
console.log(myh5);

let ele = document.createElement("p");
let tx = document.createTextNode("fhbfdqjmvnj");
ele.appendChild(tx);
let fin = document.body.appendChild(ele);
console.log(fin);
fin.className = "team";
let attr = document.createAttribute("data-user");
fin.setAttributeNode(attr);
attr.value = "Mohammed";