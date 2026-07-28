class Vehicle {
    startEngine() {
        console.log("Vehicle Started");
    }
}

class Car extends Vehicle {
    startEngine() {
        console.log("Car Engine Started");
    }
}

class Bike extends Vehicle {
    startEngine() {
        console.log("Bike Engine Started");
    }
}

let vehicles = [new Car(), new Bike()];

vehicles.forEach(vehicle => vehicle.startEngine());