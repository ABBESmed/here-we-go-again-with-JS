let g = 66;

if(g < 100){
    console.log("true");
}else{
    console.log("false");
}

let t = 12;

if(t > 80){
    console.log("what");
}else if(t > 9 && t < 15){
    console.log("SON");
}else{
    console.log("done");
}

let r = "med";
let o = "hhh";

if(r == "gg"){
    console.log("wow");
}else if(r == "med"){
    if(o === "hhh"){
        console.log("yes");
    }else{
        console.log("no");
    }
}else{
    console.log("okk");
}

let k = "z";

k === "z" ? console.log("time") : console.log("keep");


let Name = "eack";
let Name1 = "rott";
let Name3 = "spma";

Name === "eack" ? console.log("eack")
: Name1 === "ahmed" ? console.log("ahmed")
: Name3 === "spma" ? console.log("spma")
: console.log("none");

let MyAge = 30;
console.log(`My age is ${MyAge || 22}`);

let Tall = 5.3;

// only for ?? nullish operato 
let wat = null; // null
let mer;  // undefined
console.log(Tall);
console.log(wat ?? 36);
console.log(mer ?? 6);