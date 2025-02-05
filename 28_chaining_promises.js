let p1= new Promise((resolve, reject) => {
    console.log("p1 is in pending");
    setTimeout(() => {
        console.log("p1 is in fulfilled");
        resolve("p1 is fulfilled");
    },5000)
})
p1.then((value) => {// this then method will return the value of the previous promise(p1)
    console.log(value);
    return new Promise((resolve, reject) => {//Instead of creating a variable we can also directly return the promise
        console.log("p2 is in pending");
        setTimeout(()=>{
            console.log("p2 is in fulfilled");
            reject(new Error("i am an error"))
        },5000)
    })
}).then((value)=>{// this then method will return the value of the previous promise. 
    console.log(value);
}).catch((error)=>{
    console.log(error);
    let p3=new Promise((resolve, reject) => {// we can also create a new promise in catch method by declaring a variable in it.
        console.log("p3 is in pending");
        setTimeout(()=>{
            console.log("p3 is in fulfilled");
            resolve("p3 is fulfilled");
        },5000)
    })
}).then((value)=>{
    console.log(value);
}).catch((error)=>{
    console.log(error);
})

// In this we are creating a chain of promises, we can create a promise in then method, but we can't use catch method in then method, we can use catch method only in the last. This is because catch method is used to handle the error that is thrown by the previous promise. This is why we can't use catch method in then method because then method is used to handle the value. If we use catch method in then method, it will handle the value as an error.

// this chaining of promises are used to handle the asynchronous code. we can also handle the pyramid of doom problems by using this method


// creating a onload funtion using promise

const loadScript=(button)=>{
    return new Promise((resolve, reject)=>{
        let button=document.createElement(button);
        button.src=src
        document.body.appendChild(button);
        button.onload=()=>{
            resolve(true);
            console.log("button is loaded");
        }
        button.onerror=()=>{
            reject(new Error("button is not loaded"));
        }
    })

}
let ab=loadScript("https://google.com")
ab.then((value)=>{
    console.log(value);
}).catch((error)=>{
    console.log(error);
})