let promise =new Promise((resolve,reject)=>{
    console.log("promise is in pending");
    setTimeout(()=>{
        console.log("promise is resolved");
        resolve(true)
    },5000)
})
promise.then((value)=>{
    console.log("promise1 is fulfilled"+value);
}).catch(()=>{
    console.log("there is an error 1");
})
promise.then((value)=>{
    console.log("promise2 is fulfilled"+value);
}).catch(()=>{
    console.log("there is an error 1");
})
promise.then((value)=>{
    console.log("promise3 is fulfilled"+value);
}).catch(()=>{
    console.log("there is an error 1");
})
promise.then((value)=>{
    console.log("promise4 is fulfilled"+value);
}).catch(()=>{
    console.log("there is an error 1");
})
// here we created 4 then handling methods for the same promise, these handlings will execute at same time with no order, this is because of the nature of promise, we can create n number of handlings for same promise, then also those handlings will execute.