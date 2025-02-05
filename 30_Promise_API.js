// promises Api this method is used to execute the set of promises at a time.
// now we create the promises,
let p1=new Promise((resolve, reject) => {
    console.log("I am a promise one");
    setTimeout(()=>{
        resolve("promise one is resolve");
    })
})
let p2=new Promise((resolve, reject) => {
    console.log("I am a promise two");
    setTimeout(()=>{
        resolve("promise two is resolve");
    })
})
let p3=new Promise((resolve, reject) => {
    console.log("I am a promise three");
    setTimeout(()=>{
        resolve("promise three is resolve");
    })
})
let p4=new Promise((resolve, reject) => {
    console.log("I am a promise four");
    setTimeout(()=>{
        resolve("promise four is resolve");
    })
})
// promise.all method is wait until all the promises are resolved then it will execute the next line of code. Then it will give the outcome of those promises in an array form, that array will consist of resolved values of these promises.If any error occurs, this method will not work, it will throw an error.
let promise_all1=Promise.all([p1,p2,p3,p4])
promise_all1.then((value)=>{
    console.log(value);
})

// promise.allSettled method is used to execute the set of promises at a time. It will wait until all the promises are settled, whether they are resolved or rejected. It will give the outcome of those promises in an array form, that array will consist of settled values of these promises. it will show the status of the promise and the value of the promise.
let promise_all2=Promise.allSettled([p1,p2,p3,p4])
promise_all2.then((value)=>{
    console.log(value);
})


// promise.race method will return the promise which is executing first. if all the promises are exectuing at a time, it will return the first promise. if the first promise is rejected, it will return the rejected promise.
let promise_all3=Promise.race([p1,p2,p3,p4])
promise_all3.then((value)=>{
    console.log(value);
})

// promise.any method will return the first executing promise. if all the promises are executing at a time, it will return the first promise. if the first promise is rejected, it will check for other promise which is executng next after the rejected promise. if all the promises are rejected, it will throw an error.
let promise_all4=Promise.any([p1,p2,p3,p4])
promise_all4.then((value)=>{
    console.log(value);
})

//promise.resolve this method will return the value of the promise. If the value is a promise, it will return the value of that promise. If the value is not a promise, it will return the value itself.
// this will return the promises which are resolved not rejected
let promise_all5=Promise.resolve("I am a promise resolve");
promise_all5.then((value)=>{
    console.log(value);
})



// this will return the promises which are rejected not resolved.
let promise_all6=Promise.reject(error)
promise_all6.catch((error)=>{
    console.log(error);
})