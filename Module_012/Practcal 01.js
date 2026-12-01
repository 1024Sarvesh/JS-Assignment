// Create a synchronous program with multiple console statements and observe execution 
// order. 

const con = async () => {
    await new Promise((res, rej) => {
        console.log("hello")
        console.log("2345")
    })

}
console.log("hello1")
con()


// Use setTimeout() to display a message after three seconds. 

setTimeout(() => {
    console.log("settimeout")
}, (3000))


// Use setInterval() to display a counter every second. 

// setInterval(()=>{
//     function inc(){
//        console.log("hello")
//     }
//     inc()
// },(1000))


// Create a countdown timer using setInterval(). 
let count = 10;

let timer = setInterval(() => {
    console.log(count);

    count--;

    if (count < 0) {
        clearInterval(timer);
        console.log("Time's up!");
    }
}, 1000);


// Stop a running interval using clearInterval(). 


let count1 = 1;

let stoptimer = setInterval(() => {
    console.log(count1);
    count1++;

    if (count1 > 5) {
        clearInterval(stoptimer);
        console.log("Interval stopped!");
    }
}, 1000);


// Create a function that accepts a callback and executes it

function greet(callback) {
    console.log("Hello!");

    callback();
}

function message() {
    console.log("Welcome to JavaScript!");
}

greet(message);


// Create a function that simulates a delayed server response using a callback. 

function getData(callback) {
    console.log("Fetching data...");

    setTimeout(() => {
        let data = "Data received from server!";
        callback(data);
    }, 2000);
}

getData((result) => {
    console.log(result);
});


// Convert a callback-based operation into a Promise. 

function getData1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data received successfully!");
        }, 2000);
    });
}

getData1().then((result) => {
    console.log(result);
});

// Create a Promise that resolves after two seconds. 

let myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise resolved after 2 seconds!");
    }, 2000);
});

myPromise.then((result) => {
    console.log(result);
});


//  Create a Promise that rejects with an error. 

let myPromise1 = new Promise((resolve, reject) => {
    reject(new Error("Something went wrong!"));
});

myPromise1.catch((error) => {
    console.log(error.message);
});


// Handle Promise success using .then(). 

let promise = new Promise((resolve) => {
    resolve("Operation successful!");
});

promise.then((result) => {
    console.log(result);
});

//  Handle Promise failure using .catch(). 


let promise1 = new Promise((resolve, reject) => {
    reject("Operation failed!");
});

promise1.catch((error) => {
    console.log(error);
});

// Use .finally() to perform cleanup. 


let promise2 = new Promise((resolve, reject) => {
    resolve("Data loaded successfully!");
});

promise2
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Loading completed!");
    });

// Create an asynchronous function using async. 

async function getMessage() {
    return "Hello from async function!";
}

getMessage().then((result) => {
    console.log(result);
});

