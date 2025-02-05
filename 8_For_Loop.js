// for loop

for (let i = 0; i < 5; i++) {
    console.log(i);
}

let sum=0;
let n=prompt("Give a number:");
for (let i = 1; i <= n; i++) {
    sum += i;
}

//For-in-->Loop

let obj={
    harry:40,
    rohan:30,
    sohan:50,
    rahul:60,
    ankit:70,
    anurag:80
}

for(let a in obj){
    console.log(a);// this will print the keys in object.
    console.log(obj.a);// this will print the values of the object.
}


// for of loop
// this loop will work on inly iterative objects ex: string, arrays etc.

for(let f of "Abhiram"){
    console.log(f);
}

// output: 
// A
// b
// h
// i
// r
// a
// m

