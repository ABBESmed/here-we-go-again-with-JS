/*setTimeout(() => {console.log("hello again")}, 5000);

let z = 20;
if(z < 30){
    var x = 50;   // var does not respect block scope, so we can access and print the variable outside the block. This applies only to var.
    let v = 999;
}
console.log(x);
console.log(v);

function hi(){
    let g = 22;  // var respects function scope, so a variable declared inside a function cannot be accessed outside that function.
    var r = 55;
}
console.log(g);
console.log(r);*/

let arr = ["abbes", "mohammed", "zoheir"];
let newArr = arr.map(function(element){
    return "Mr " + element;
})
console.log(newArr);

let p = [20, 30, 40, 50, 60, 70, 80, 90, 100];
let t = p.filter(function(x){
    return x > 40;
})
console.log(t);

let yyy = [66, 854, 65225, 4125];
let hhh = yyy.reduce(function(prevValue, currentValue){
    return prevValue + currentValue;
})
console.log(hhh);