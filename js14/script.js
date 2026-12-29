/*class Car {
    constructor(color , speed){
        this.color = color;
        this.speed = speed;
    }
    drive(){
        console.log(`the color is ${this.color} and the speed is ${this.speed}`);
    }
}

let car1 = new Car("red", 120);
let car2 = new Car("green" , 140);
car1.drive();
car2.drive();*/

class Car {
    static x;
    constructor(color , speed , x){
        this.color = color;
        this.speed = speed;
        this.x = x;
    }
    drive(){
        console.log(`the color is ${this.color} and the speed is ${this.speed} and x is ${this.x}`);
    }

    static hello(){
        console.log("hello");
    }
}

let car1 = new Car("red", 120 , 3);
let car2 = new Car("green" , 140 , 9);
car1.drive();
car2.drive();
Car.x;
Car.hello();



class Vehicle {
    constructor(speed) {
        this.speed = speed;
    }

    move() {
        console.log("Moving...");
    }
}

class Cars extends Vehicle {
    drive() {
        console.log(`Driving at ${this.speed} km/h`);
    }
}

let car11 = new Cars(120);

car11.move();
car11.drive();



/*```javascript
// PARENT CLASS
class Vehicle {

    // The parent constructor receives the speed value
    constructor(speed) {

        // Store the speed inside the current object
        this.speed = speed;
    }

    // A method belonging to Vehicle
    move() {
        console.log("Moving...");
    }
}


// CHILD CLASS
class Cars extends Vehicle {

    // The child constructor receives speed and brand
    constructor(speed, brand) {

        // Call the parent constructor and send it the speed value
        // The parent already knows how to initialize speed
        super(speed);

        // Store the brand inside the current object
        this.brand = brand;
    }

    // A method belonging to Cars
    drive() {
        console.log(`Driving a ${this.brand} at ${this.speed} km/h`);
    }
}


// CREATE AN OBJECT
// Create one Cars object and send it two arguments
let car1 = new Cars(120, "BMW");


// USE THE METHODS
car1.move();  // Inherited from Vehicle
car1.drive(); // Belongs to Cars

// OUTPUT:
// Moving...
// Driving a BMW at 120 km/h
```*/


/*class Car {

    // Private property
    #brand;

    // Constructor receives the brand
    constructor(brand) {
        this.#brand = brand;
    }

    // Method to read the private brand
    getBrand() {
        return this.#brand;
    }

    // Method to change the private brand
    changeBrand(newBrand) {
        this.#brand = newBrand;
    }
}

// Create a car object
let car1 = new Car("BMW");

// Read the current brand
console.log(car1.getBrand()); // BMW

// Change the brand
car1.changeBrand("Mercedes");

// Read the updated brand
console.log(car1.getBrand()); // Mercedes*/