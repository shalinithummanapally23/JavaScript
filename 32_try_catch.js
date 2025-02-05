// these try catch methods are used to handle the errors in the script
try{
    console.log(abhi);
}
catch(error){
    console.log("i am and error"+error);
    console.log(error.name);
    console.log(error.message);
    console.log(error.stack);
}

// custom errors

try{
    console.log(abhi);
    throw new Error("this is a custom error");
}
catch(error){
    console.log("i am and error"+error);
    console.log(error.name);
    console.log(error.message);
    console.log(error.stack);
}

// we can also create custom error classes using throw keyword
try {
    let age=prompt("what is ur age?")
    age=Number.parseInt(age)
    if(age>120){
        throw new Error("age is too high");
    }
} catch (error) {
    console.log(error.message);
}

// we can also use finally clause in try catch method, the code inside the finally clause will execute in all the cases, if the error occurs or not, finally block will execute.

try{
    let age=prompt("what is ur age?")
    age=Number.parseInt(age)
    console.log("your age is"+" "+age);
    if(age>120){
        throw new SyntaxError("age is too high");
    }
}
catch(error){
    console.log(error.message);
    console.log(error.name);
}

finally{
    console.log("you are not a robot");
}