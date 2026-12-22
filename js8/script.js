function hello(username){
    console.log(`hello ${username}`);
}
hello("mohammed");

function multi(num){
    let result = num * num;
    console.log(result);
}
multi(9);

function sum(n1, n2){
    let r = n1 + n2;
    console.log(r);
}
sum(1, 3);

function minu(a, b){
    return a - b; 
}
let g = minu(5, 3);
console.log(g)

function shrt(named){
    if(named.length > 5){
        return `${named} too long`;
    }else{
        return `${named} short`;
    }
}
let rr = shrt("mohammed");
console.log(rr);

function hii(){
    console.log("hi");
}
let errd = hii;
errd();

let si = function(){
    console.log("heeelllloooo");
}
si();


function yo(name){
    name();
}
yo(function(){
    console.log("yo");
})


setTimeout(function(){
    console.log("helloooooo anata"); 
}, 3000);
