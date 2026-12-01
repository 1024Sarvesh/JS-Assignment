// Demonstrate global execution context and function execution context. 

var name = "sarvesh";

function context() {
    var message = "Hello";

    console.log(message);
    console.log(name);
}

context();

// Demonstrate hoisting with var, let and const. 

console.log(a);

var a = 10;
// console.log(b);

let b = 20;

// console.log(c);

const c = 30;


// Create a closure that maintains a private counter.

function counter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const increment = counter();

increment();
increment();
increment();


// Create a function that returns another function for multiplication. 

function multiply(a) {
    return function (b) {
        return a * b;
    };
}

const multiplyBy2 = multiply(2);
const multiplyBy5 = multiply(5);

console.log(multiplyBy2(10));
console.log(multiplyBy5(10));


// Build a private bank account balance using closures. 

function bankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            balance += amount;
            console.log("Deposited:", amount);
        },

        withdraw(amount) {
            if (amount <= balance) {
                balance -= amount;
                console.log("Withdrawn:", amount);
            } else {
                console.log("Insufficient balance");
            }
        },

        getBalance() {
            return balance;
        }
    };
}

const account = bankAccount(1000);

account.deposit(500);
account.withdraw(200);

console.log(account.getBalance());


//  Create a higher-order function that accepts another function as an argument. 


function calculate(a, b, operation) {
    return operation(a, b);
}

function add(x, y) {
    return x + y;
}

function multiply1(x, y) {
    return x * y;
}

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, multiply1));

// Create a pure function that calculates the square of a number. 

function square(num) {
    return num * num;
}

console.log(square(5));
console.log(square(5));
console.log(square(4));

// Demonstrate the difference between pure functions and functions with side effects. 


function add(a, b) {
    return a + b;
}

console.log(add(10, 20));

let total = 0;

function addToTotal(num) {
    total += num;
    console.log(total);
}

addToTotal(10);
addToTotal(20);



// Demonstrate the this keyword in a regular function and an object method.

console.log(this);

function showThis() {
    console.log(this);
}

const student = {
    name: "Rahul",

    greet: function () {
        console.log(this.name);
    }
};

showThis();
student.greet();


// . Use call() to borrow a method from another object.

const person1 = {
    name: "Rahul"
};

const person2 = {
    name: "Amit"
};

function introduce(city) {
    console.log(
        `My name is ${this.name} and I live in ${city}`
    );
}

introduce.call(person1, "Varanasi");
introduce.call(person2, "Delhi");


// Use apply() to pass arguments as an array. 


const person = {
    name: "Rahul"
};

function introduce1(city, country) {
    console.log(
        this.name + " lives in " + city + ", " + country
    );
}

introduce1.apply(person, ["Varanasi", "India"]);

//  Use bind() to create a new function with a fixed this value. 


function greet(city) {
    console.log("Hello " + this.name + " from " + city);
}

const newFunction = greet.bind(person);

newFunction("Varanasi");


//  Create an object using a constructor function. 


function Student(name, age) {
    this.name = name;
    this.age = age;
}

const student1 = new Student("Rahul", 22);
const student2 = new Student("Amit", 23);

console.log(student1);
console.log(student2);


// Add a method to a constructor's prototype.


function Student1(name) {
    this.name = name;
}

Student1.prototype.greet = function () {
    console.log("Hello " + this.name);
};

const student3 = new Student1("Rahul");

student3.greet();


// Create two objects that share a method through their prototype. 

function Person(name) {
    this.name = name;
}

Person.prototype.sayHello = function () {
    console.log("Hello, I am " + this.name);
};

const person3 = new Person("Rahul");
const person4 = new Person("Amit");

person3.sayHello();
person4.sayHello();

console.log(
    person3.sayHello === person4.sayHello
);


// Create an ES6 class named Student with a constructor and methods. 


class Student2 {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    display() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }

    study() {
        console.log(this.name + " is studying");
    }
}

const student4 = new Student2("Rahul", 22);

student4.display();
student4.study();