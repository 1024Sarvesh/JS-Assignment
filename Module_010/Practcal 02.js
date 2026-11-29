// Find the most expensive product in an array. 

let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 30000 }
];

let expensive = products.reduce((max, product) => {
    return product.price > max.price ? product : max;
});

console.log(expensive);

//  Find the second-highest number in an array. 

let numbers = [10, 50, 30, 80, 60, 80];

let uniqueNumbers = [...new Set(numbers)];

uniqueNumbers.sort((a, b) => b - a);

let secondHighest = uniqueNumbers[1];

console.log(secondHighest);


// Group products by category using reduce(). 


let products1 = [
    { name: "Laptop", category: "Electronics" },
    { name: "Mobile", category: "Electronics" },
    { name: "Shirt", category: "Clothing" },
    { name: "Jeans", category: "Clothing" }
];

let grouped = products1.reduce((result, product) => {
    let category = product.category;

    if (!result[category]) {
        result[category] = [];
    }

    result[category].push(product.name);

    return result;
}, {});

console.log(grouped);

//  Create a frequency counter that counts how many times each element appears. 

let numbers1 = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4];

let frequency = numbers1.reduce((result, num) => {
    result[num] = (result[num] || 0) + 1;

    return result;
}, {});

console.log(frequency);


// Transform orders into a sales report showing total revenue by product category

let orders = [
    {
        product: "Laptop",
        category: "Electronics",
        price: 50000,
        quantity: 2
    },
    {
        product: "Mobile",
        category: "Electronics",
        price: 20000,
        quantity: 3
    },
    {
        product: "Shirt",
        category: "Clothing",
        price: 1000,
        quantity: 5
    },
    {
        product: "Jeans",
        category: "Clothing",
        price: 2000,
        quantity: 2
    }
];

let salesReport = orders.reduce((report, order) => {
    let category = order.category;

    if (!report[category]) {
        report[category] = 0;
    }

    report[category] += order.price * order.quantity;

    return report;
}, {});

console.log(salesReport);