//synchronize the data
//in this the data will be executed one after the another, for example, we declared two variables x and y and we are printing them in the console, but the console will print x+y, first it will take the input of x and the y, after thaking input it will perform the math operation and then it will print the result. this process will be in step by step form.

let x=prompt("enter value of x:");
let y=prompt("enter value of y");
let z=x+y;
console.log(z);

//Asynchronize 
// in this the data will be executed after some time, in this case we generally use the settimeout method.
setTimeout(function(){
    alert("Helloworld")
},500)// this alert will appear on the webpage after the 5 seconds. this schedules the execution of the alert,this means that the execution of the alert will be delayed by 5 seconds. this is known as asynchronous execution. the execution of the code will not be blocked by the execution of the alert.