let M = [1,1,1,1,1,2,3,4,5,5,5,5,5];

let x = new Set([1,1,1,1,1,2,3,4,5,5,5,5,5]);

console.log(M);
console.log(x);
console.log(x.size);
console.log(x.delete(5));
console.log(x);
console.log(x.add(5));
console.log(x.has(1));

let g = {
    username: "Mohammed",
    age: 28
};
let user = "username";
console.log(g.username);
console.log(g[user]);

let i = new Map();
i.set("type", "gaming");
console.log(i);

let h = "Nassiba";

let arra = Array.from(h , char => char.toUpperCase());
console.log(arra);

console.log(..."ABBES");
console.log([..."ABBES"]);

let v = [8989, 56123, 1474];
let w = [23, 689, 139852];

let both = [...v, ...w];
v.push(100);
console.log(both);
console.log(v);

let obj1 = {
    a:1,
    b:2
};

let obj2 = {
    c:3,
    d:4
}

let obj3 = {...obj1, ...obj2};
console.log(obj3);
