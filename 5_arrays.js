let a = ['abhi', 10, 'ram', 20, 'shyam', 30, false]; // we can add different types of datatypes in array.
console.log(a);
console.log(a.length); // it will print the length of array which is 7 in this case

console.log(a[0]);// printing the values of array using the index values.
console.log(a[1]);
console.log(a[2]);

// we can also add new values in array
a[7] = 'gopal';
console.log(a); // it will print the updated array with new value 'gopal' at index

// we can change the existing values in array
a[1] = 100;
console.log(a); // it will print the updated array with new value 100 at index 1

console.log(typeof(a));

//Array methods
// 1. push() method
// it is used to add new values at the end of array
let b = [1, 2, 3, 4, 5];
console.log(b);
b.push(6);
console.log(b); // it will print the updated array with new value 6 at the end

let r= b.push(7);
console.log(r); // it will print the length of array which is 7 in this case

// 2. pop() method
// it is used to remove the last element from array
b.pop();
console.log(b); // it will print the array after removing the last element

let t=b.pop();
console.log(t); // it will print the removed element which is 5 in this case


// shift
// it is used to remove the first element from array
b.shift();
console.log(b); // it will print the array after removing the first element

let m=b.shift();
console.log(m); // it will print the removed element which is 1 in this case

//unshift
// it is used to add new elements at the beginning of array
b.unshift(10);
console.log(b); // it will print the array after adding new element at the beginning
let w=b.unshift(20);
console.log(w); // it will print the length of array which is 4 in this case
//toString

let c = [1, 2, 3, 4, 5];
console.log(c.toString()); // it will print the array in string format which is 1,2,3,4,5

//join

let f=c.join("_");
console.log(f); // it will print the array in string format which is 1_2_3_4_5


// delete method
//it is used to delete any values in array.
// it is not a function it is a keyword
let d=[1,2,3,4,5];
delete d[0];
console.log(d); // it will print the array after deleting the first element
// it will print the array with undefined at the first position
console.log(d.length);
// it will print the length of array which is 5 in this case. it does not change the length of array while using the delete method for array.

//concat method
// it is used to merge two arrays into one array
let e=[1,2,3];
let g=[4,5,6];
let h=e.concat(g);
console.log(h); // it will print the array after merging two arrays into one array
console.log(h.length);
// it will print the length of array which is 6 in this case.Combination of two arrays.

//sort method
// it is used to sort the array in ascending order
let i=[5,2,8,1,9];
i.sort();
console.log(i); // it will print the array after sorting in ascending order
// it will print the array in ascending order which is 1,2,5,8,

//reverse method
//this will reverse the order of the values in array.
let j=[1,2,3,4,5];
j.reverse();
console.log(j); // it will print the array after reversing the order of the values in array


//splice method
// it is used to add or delete values in array at any index position.

let n=[1,2,3,4,5,6,7,8,9,0];
n.splice(2, 3, 10,20,30,40);
console.log(n); // it will print the array after adding values at index position 2 and deleting the 3 values after the 2nd index value.

// slice method
// it is used to get the values from array at any index position.
let q=[2,3,44,55,6,77];
let p=q.slice(1,4);
console.log(p); // it will print the array after getting the values from array at index position


// loops in arrays

//for.each loop

let su=[12,45,78,23,15,56];
su.forEach((element)=>{
    console.log(element*element);
})
// this code is used to multiply each element with itself.

//for...of loop

let vr=[12,5,6,4,2,3,7];
for(let x of vr){
    console.log(x);
}
// mostly thi sloop is used to access the array elements easily

//for...in loop
let me=[1,2,3,4,5,6,7,8,9];
for(let i in me){
    console.log(i);
}
// this loop is used to access the index of the array elements.
