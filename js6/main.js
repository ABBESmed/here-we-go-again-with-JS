let x = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(x);
console.log(x[1]);
console.log(x.push(9));
console.log(x)
x[0] = 0;
console.log(x);
x.pop();
console.log(x);
console.log(x[4]);

let y = [0, 2, 4, 8]
console.log(y.splice(1, 1))
console.log(y);

let z = ["mohammed", "zoheir", "horizon"];
let f = [28, 5, 99, 88];
let uniArr = z.concat(f);
console.log(uniArr);

let v = [78, 55, 24, "wattson", "bob", "batman"];
console.log(v.sort())
console.log(v.reverse())

let k = [9, 6, 245, 888, 245];
console.log(k.slice(1, 3));
console.log(k.slice(1, -1));

console.log(k.indexOf(245, 3));
console.log(k.lastIndexOf(245));
console.log(k.includes(9999));

let r = ["hal", "jim", "bob", "tim", "eryc"];
r.sort()
r.push("timmy", "james")
r.pop();
console.log(r);
console.log(r[0]);
if(r.includes("jim")){
    console.log("element has been found.");
}else{
    console.log("element not found");
}
r.includes("jim") ? console.log("element has been found.") : console.log("element not found");