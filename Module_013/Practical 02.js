//  Create a Person class and inherit it into an Employee class. 


class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log(`My name is ${this.name}`);
    }
}

class Employee extends Person {
    constructor(name, age, salary) {
        super(name, age);
        this.salary = salary;
    }

    showSalary() {
        console.log("Salary:", this.salary);
    }
}

const employee1 = new Employee("Rahul", 25, 30000);

employee1.introduce();
employee1.showSalary();


//  Demonstrate encapsulation using private class fields.


class BankAccount {
    #balance = 1000;

    deposit(amount) {
        this.#balance += amount;
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount();

account.deposit(500);

console.log(account.getBalance());

// console.log(account.#balance); // SyntaxError


// Create getters and setters in a class. 

class Student {
    constructor(name) {
        this._name = name;
    }

    get name() {
        return this._name;
    }

    set name(newName) {
        if (newName.length > 0) {
            this._name = newName;
        }
    }
}

const student = new Student("Rahul");

console.log(student.name);

student.name = "Amit";

console.log(student.name);


// Create a static method inside a class. 

class MathOperation {
    static add(a, b) {
        return a + b;
    }
}

console.log(MathOperation.add(10, 20));

//  Create separate JavaScript modules and export/import functions. 

export function add(a, b) {
    return a + b;
}

export function multiply(a, b) {
    return a * b;
}

//  Demonstrate shallow copying and deep copying of nested objects.

const original = {
    name: "Rahul",
    address: {
        city: "Varanasi"
    }
};

const shallowCopy = { ...original };

shallowCopy.address.city = "Delhi";

console.log(original.address.city);


// Use Map to store student IDs and student names.

const students = new Map();

students.set(101, "Rahul");
students.set(102, "Amit");
students.set(103, "Priya");

console.log(students.get(101));

console.log(students.has(102));

students.delete(103);

console.log(students.size);

students.forEach((name, id) => {
    console.log(id, name);
});

//  Use Set to remove duplicate values from an array. 

const numbers = [1, 2, 3, 2, 4, 1, 5, 3];

const uniqueNumbers = [...new Set(numbers)];

console.log(uniqueNumbers);





