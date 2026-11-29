// Use forEach() to print all student names. 

const students = ["dhoni", "abhishek", "sonal", "atankvadi", "sachin"]

students.forEach(element => {
    console.log(element)
});

// Use map() to create an array containing the squares of numbers. 

let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares);

// Use map() to extract student names from an array of student objects.

let student = [
    { id: 1, name: "Rahul", marks: 85 },
    { id: 2, name: "Priya", marks: 90 },
    { id: 3, name: "Aman", marks: 75 }
];

let names = student.map(student => student.name);

console.log(names);



// Use filter() to find all even numbers. 

let numbers1 = [1, 2, 3, 4, 5, 6, 7, 8];

let evenNumbers = numbers1.filter(num => num % 2 === 0);

console.log(evenNumbers);

// Use filter() to find students who scored above 75 marks. 

let students2 = [
    { name: "Rahul", marks: 85 },
    { name: "Aman", marks: 65 },
    { name: "Priya", marks: 92 },
    { name: "Neha", marks: 70 }
];

let result = students2.filter(student => student.marks > 75);

console.log(result);


// Use find() to locate a student by ID. 

let students3 = [
    { id: 101, name: "Rahul" },
    { id: 102, name: "Priya" },
    { id: 103, name: "Aman" }
];

let studentId = students3.find(s => s.id === 102);

console.log(studentId);

// Use findIndex() to find the position of a product. 

let products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
    { id: 3, name: "Tablet" }
];

let index = products.findIndex(p => p.name === "Mobile");

console.log(index);



// Use some() to check whether any student failed. 

let students4 = [
    { name: "Rahul", marks: 85 },
    { name: "Aman", marks: 30 },
    { name: "Priya", marks: 90 }
];

let failed = students4.some(student => student.marks < 40);

console.log(failed);


//  Use every() to check whether all students passed. 


let students5 = [
    { name: "Rahul", marks: 85 },
    { name: "Aman", marks: 65 },
    { name: "Priya", marks: 90 }
];

let passed = students5.every(student => student.marks >= 40);

console.log(passed);



//  Use reduce() to calculate the sum of numbers. 

let numbers2 = [10, 20, 30, 40, 50];

let sum = numbers2.reduce((total, num) => {
    return total + num;
}, 0);

console.log(sum);


// Use reduce() to calculate the average marks of students. 

let students6 = [
    { name: "sarvesh", marks: 80 },
    { name: "Priya", marks: 90 },
    { name: "amaresh", marks: 70 }
];

let total = students6.reduce((sum, student) => {
    return sum + student.marks;
}, 0);

let average = total / students6.length;

console.log(average);


//  Use reduce() to calculate the total shopping cart price. 


let cart = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 }
];

let totalPrice = cart.reduce((total, item) => {
    return total + item.price;
}, 0);

console.log(totalPrice);


// Sort student marks in ascending order.

let marks = [85, 45, 95, 60, 75];

marks.sort((a, b) => a - b);

console.log(marks);


//  Sort student marks in descending order. 

marks.sort((a, b) => b - a);

console.log(marks);


// Sort products by price. 

cart.sort((a, b) => a.price - b.price);

console.log(cart);


// Sort students alphabetically by name. 

// students.sort((a, b) => a.name.localeCompare(b.name));

// console.log(students);


//  Use flat() to flatten a nested array. 

let numbers3 = [1, 2, [3, 4], [5, 6], 7];
let result1 = numbers3.flat();
console.log(result1);

//  Use flatMap() to transform an array of students into a list of subjects. 

let students7 = [
    { name: "Rahul", subjects: ["Math", "Science"] },
    { name: "Priya", subjects: ["English", "Computer"] },
    { name: "Aman", subjects: ["Math", "Hindi"] }
];

let subjects = students7.flatMap(student => student.subjects);

console.log(subjects);


//  Chain filter() and map() to get the names of students who scored above 80.


let result2 = students2
    .filter(student => student.marks > 80)
    .map(student => student.name);

console.log(result2);


//  Use reduce() to group students according to their grades. 


let students8 = [
    { name: "Rahul", grade: "A" },
    { name: "Priya", grade: "B" },
    { name: "Aman", grade: "A" },
    { name: "Neha", grade: "C" },
    { name: "Ravi", grade: "B" }
];

let grouped = students8.reduce((result, student) => {
    let grade = student.grade;

    if (!result[grade]) {
        result[grade] = [];
    }

    result[grade].push(student.name);

    return result;
}, {});

console.log(grouped);