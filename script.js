let Animal = class {
    constructor() {
        this.name = "Roxy";
        this.breed = "Labrador";
    }
}

let an1 = new Animal();

class Human {
    constructor() {
        this._age = 12;
    }

    set age(val) {
        if (val < 0) {
            console.error("age is less then 1");
            return;
        }
        this._age = val;
        return this._age
    }
    get age() {
        return this._age
    }
}

let h1 = new Human();
// console.log(h1.age);
