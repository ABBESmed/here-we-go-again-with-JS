let x = 20;
let y = 1.56863;
console.log(typeof(x.toString()));
console.log(y.toFixed(3));

let z = "5";
console.log(typeof(parseInt(z)));

let u = 5;
let g = "6";
console.log(typeof(Number.isNaN(u * g)));

let f = "welcom back, esteemed audience";
console.log(f.toUpperCase());
console.log(f.replaceAll("e" , "o"));
console.log(f.split("").reverse().join(""));

console.log(f.toUpperCase().replaceAll("E", "O").split("").reverse().join(""));