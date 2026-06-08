class Vehicle {
    start() {
        throw new Error("Method must be implemented");
    }
}

class Car extends Vehicle {
    start() {
        console.log("Car starts with key");
    }
}

let car = new Car();
car.start();