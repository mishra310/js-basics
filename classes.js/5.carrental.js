class Car {
    constructor(model, rentPerDay) {
        this.model = model;
        this.rentPerDay = rentPerDay;

    }
}
class Rental {
    calculateRent(car, days) {
        return car.rentPerDay * days;

    }

}
let car = new Car("swift", 1500);

let rental = new Rental();

console.log(rental.calculateRent(car, 5));
