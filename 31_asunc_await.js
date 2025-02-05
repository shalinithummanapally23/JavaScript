// "async" this keyword is used in defining a function that can be called as a coroutine. It is used to define a function that can be paused and resumed at specific points, allowing other tasks.
// if we use this keyword in a function, that function will return a promise, any value that returns will be a funtion.

async function myFunction() {
    console.log("Hello");
    return "world"// here "world" is the value of the promise, it may reject/resolve but it will be fulfilled and the promise will be returned.
}
// myFunction(); // this will return a promise, and the value of the promise will be a function
myFunction()// this will return a promise and the value of the promise will be "world"

// here we are creating a handler to the promise returned by myFunction()
myFunction().then((value) => {
    console.log(value);
})

async function myFunction2() {
    console.log("abhiram");
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("hello abhiram");
            resolve("resolved")
            reject(new Error("i am an error"))
        }, 3000)
    })
}
myFunction2().then((value) => {
    console.log(value);
}).catch((error)=>{
    console.log(error)
})

//here myfuntion, myfunction2 these functions will work in same way, but the method of approach will be different.

// await--> this keyword is used to pause the execution of the promise until the current promise is resolved or rejected.

async function abhiram() {
    console.log("hey abhiram");
    let p1 = new Promise((resolve, reject) => {
        console.log("i am promise 1");
        setTimeout(() => {
            resolve("i am promise 1 resolved");
        },5000)
    })
    let p2 = new Promise((resolve, reject) => {
        console.log("i am promise 2");
        setTimeout(() => {
            resolve("i am promise 2 resolved");
        },9000)
    })

    console.log("p1 is waiting");
    let a = await p1 // here p1 will execute first
    console.log("p1 is executed");
    console.log("p2 is waiting");
    let b = await p2// here p2 will wait until the execution of the p1
    console.log("p2 is executed");
    return [a,b]
}

abhiram()

