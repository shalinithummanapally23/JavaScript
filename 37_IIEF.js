// IIFE immediately invoke function expression
// (function(){})()
// IIFE is used to create a scope for the code inside it
// it is used to prevent the code from being executed globally
(function(name,a,b){
    console.log(name);
    return a+b
})("abhiram",10,23)
// this method is used to call the function and return the result

((name)=>{
    console.log("abhiram",name);
})("abhiram")

let a=()=>{
    console.log("abhiram");
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("promise resolved");
            resolve("resolved");
        },4000)
    })
}
// this is an example of a function that returns a promise
(async()=>{
    let result=await a();
    console.log(result);
    let result2=await a();
    console.log(result2);
    let result3= await a();
    console.log(result3);
})()