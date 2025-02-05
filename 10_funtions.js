// function with parameters
function Average(a,b,c){
    return (a+b+c)/3;
}
console.log(Average(4,5,6));

// function without parameters

function name(){
    console.log("hello world");
}

// assigning a function to a variable
function name2(){
    console.log("hello world");
}
let b=name2();
console.log(b);


// creating a function in advance javascript

let d=()=>{
    console.log("hello world");
}
d();