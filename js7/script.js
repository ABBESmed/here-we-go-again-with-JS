for(let i = 0; 
    i < 1000; 
    i++){
        console.log(i);
        console.log("hello");
}

for(let k = 1;
    k <= 5000;
    k++
){
    document.write(` ${k}`);
}

let x = "mohammed";
for(let p = 0;
    p < x.length; 
    p++){
    console.log(x[p]);
}

let g = [1, 66, 999, 45];
for(let q = 0; 
    q < g.length;
    q++
){
    if(g[q] === 999){
        console.log(g[q]);
    }
}

let arr1 = ["abbes", "mohammed", "zoheir"];
let arr2 = [260, "DZ"];

for(o = 0;
    o < arr1.length;
    o++
){
    console.log(arr1[o]);
    for(v = 0;
        v < arr2.length;
        v++
    ){
        console.log(arr2[v]);
    }
}

let matr1 = [63, 565, 544, 232, 99, 4321];
for(j = 0 ; j < matr1.length ; j++){
    console.log(matr1[j]);
    if(matr1[j] === 232){
        console.log(matr1[j]);
        break;
    }
}