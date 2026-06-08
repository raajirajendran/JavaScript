class Vehicle {
    sound() {
        console.log("Vehicle sound");
    }
}

class Car extends Vehicle {
    sound() {
        console.log("Car horn");
    }
}

class Bike extends Vehicle {
    sound() {
        console.log("Bike beep");
    }
}

let v1 = new Car();
let v2 = new Bike();

v1.sound();
v2.sound();