// callback function: A callback function in JavaScript is a function passed as an argument to another function and executed after the completion of that function. 

function addition(a,b,callback){
    let result = a + b;
    console.log(result);
    callback(6,7) // this arguments are applicable for the callback function, here subtraction is the callback funtion.
}
function subtraction(a,b){
    let result = a - b;
    console.log(result);
}
// usage of callback function
addition(5,7,subtraction)// here we are giving a funtion as an argument to another function.