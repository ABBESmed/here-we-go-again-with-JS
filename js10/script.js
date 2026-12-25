let information = {
    firstName : "Mohammed Zoheir",
    lastName : "Abbes",
    age : 28,
    country : "Algeria",
    func : function(){
        console.log(`the first name is ${this.firstName}`);
    },
    games : {
        console : "ps2",
        game : "God of War"
    }
}
information.func();
console.log(information);
console.log(information.lastName);
console.log(information.age);


// to change something inside object for example age
information.age = 29;
console.log(information.age);

let students = [
    {
        fullName : "abbes",
        speci : "math",
        funct : function(){
            console.log(`the fullname is ${this.fullName}`);
            console.log(`his field is ${this.speci}`);
        }
    },

    {
        fullName : "mohammed",
        speci : "physics",
        funct : function(){
            console.log(`the fullname is ${this.fullName}`);
            console.log(`his field is ${this.speci}`);
        }
    },

    {
        fullName : "zoheir",
        speci : "computer science",
        funct : function(){
            console.log(`the fullname is ${this.fullName}`);
            console.log(`his field is ${this.speci}`);
        }
    }
];
console.log(students);
console.log(students[0]);
students[0].funct();

students.forEach((student) => {
    console.log(student.fullName);
});

console.log(students[1]);

// object destructuring  
/*
let ytChannel = y.ytChannel;  <=>  let {ytChannel , rank} = y;
let rank = y.rank;
*/
let y = {
    ytChannel : "bro code",
    rank : 1
};

let {ytChannel , rank} = y;
console.log(ytChannel);

let aa = [1, 2];
let [first, second] = aa;
console.log(first);