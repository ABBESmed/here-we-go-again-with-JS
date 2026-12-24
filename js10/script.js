let information = {
    firstName : "Mohammed Zoheir",
    lastName : "Abbes",
    age : 28,
    country : "Algeria",
    func : function(){
        console.log(`the first name is ${this.firstName}`);
    }
}
information.func();
console.log(information);
console.log(information.lastName);
console.log(information.age);