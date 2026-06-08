class Vehicle {
    move() {
        console.log("Vehicle is moving");
    }
}

class Car extends Vehicle {
    brand() {
        console.log("BMW");
    }
}

let car = new Car();

car.move();   // inherited method
car.brand();