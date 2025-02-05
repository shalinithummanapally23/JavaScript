// we have different methoad in console object
//like console.log(), console.error(), console.warn(), console.info() and etc
//we can use these methods to print the output in the console

console.log("Hello, World!");   
//we can also use console.log() to print the output of a variable

console.error("This is an error message");
//console.error is used to print the error message in the console, the background color will be red.

console.warn("This is a warning message");
//console.warn is used to print the warning message in the console, the background color will be yellow

console.info("This is an info message");
//console.info is used to print the info message in the console, the background color will be cyan. it is similar to the console.log() method.

console.assert(50>5);
//console.assert is used to check the condition, if the condition is true then it will print nothing. if false it's shows an error
//we can also use console.assert() to print the output of a variable

console.time("for loop") // staring the calculating of time.

for(let i = 0; i<5;i++){
    console.log(i);
}

console.timeEnd("for loop")

//we can able to know the time required to run a for loop or any other funtion using console.time() and console.timeEnd() methods. the time is in milliseconds. the timeEnd()

console.dir("")// this console method is used to print all  the properties of the html tag/ elemets.