
//! SECTION 1: Objects and OOPS Thinking(Foundation)
//! 1.	Create a user object that stores name and email and has a login method which prints “User logged in”.
let user = {
    name: "Harish",
    email: "Harish@harish.harish",
    login: function () {
        console.log("User logged in.");
    }
}


//! 2.	Imagine you now have 5 users.
//!     First, think how you would manage them without using a class.
//! Then convert the same logic using a class and observe how the code becomes cleaner.Write code for both approaches.

class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    login() {
        console.log("User logged in.");
    }
}
let u1 = new User("Harish", "h@h.h")
let u2 = new User("Anup", "a@a.a")
let u3 = new User("Sahil", "s@s.s")
let u4 = new User("Karan", "k@k.k")
let u5 = new User("Manoj", "m@m.m")


//! 	3.	Create a product object that stores name and price and has a method which returns the final price after discount.

let product = {
    name: "remote",
    price: 2300,
    discount: function () {
        return this.price - this.price / 10;
    }
}
product.discount()
//! The goal of this section is to understand why keeping data and behavior together makes code easier to manage.

//! ⸻

//! SECTION 2: Classes and Objects
//! 4.	Create a Car class with the following:
//! brand
//! speed
//! a drive method that prints the car brand and speed

class Car {
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }
    drive() {
        return this.brand + "-" + this.speed;
    }
}
let c1 = new Car("Maruti", 120)

//! 5.	Create two different car objects from the same class and verify that their data is different.
let c2 = new Car("Honda", 180)
let c3 = new Car("Toyota", 320)
//! 	6.	Answer this in your own words:
//! If classes did not exist, how would you write this logic and what problems might occur when the project becomes large ?

//! ⸻

//! SECTION 3: Constructor and this keyword
//! 7.	Create a Student class whose constructor accepts name and roll number.
//! Add a method introduce that prints both values.
class Student {
    constructor(name, rollNumber) {
        this.name = name;
        this.rollNumber = rollNumber;
    }
    values() {
        return this.name + " " + this.rollNumber;
    }
}

let s1 = new Student("harish", 7);

//! 	8.	Inside the constructor, set values using this.
//! Then try removing this and notice what error occurs and why.
// the value of name and rollNumber is undefined


//! 	9.	Create an object with two methods:
//! One method using a normal function
//!     One method using an arrow function

//!     Inside both, print this and observe the difference.

let obj = {
    nf: function () {
        console.log(this);
    },
    arrf: () => {
        console.log(this);
    }
}
obj.nf();
obj.arrf();


//! The goal is to clearly understand how this works and when it changes.

//! ⸻

//! SECTION 4: Constructor Functions and Prototypes
//! 10.	Create a User constructor function (do not use class syntax).
// function Users() {
//     this.name = "Harish";
// }
// let us1 = new Users();


//! 11.	Add a login method in two ways:
//! First, inside the constructor
// function Users() {
//     this.name = "Harish";
//     this.login = function () {
//         console.log("loggedin");
//     };
// }
// let us1 = new Users();


//! Then, move the method to the prototype
function Users() {
    this.name = "Harish";
}

Users.prototype.login = function () {
    console.log("loggedin");
}
let us1 = new Users();


//! 12.	Create two User objects and compare their login methods using equality.
//!     Explain why the result is true or false.

//! The purpose here is to understand how prototypes help share behavior efficiently.

//! ⸻

//! SECTION 5: call, apply, bind
//! 13.	Create a function that prints this.name.
//! 	14.	Create an object that contains a name property.

//! Use call to run the function using the object
//! Use apply to run the function using the object
//! Use bind to create a new function and then call it
//! 15.	Borrow a method from one object and run it for another object using call.

//! The goal is to understand how this can be manually controlled.
//! Displaying Day 58 - Question Sheet 1.md.