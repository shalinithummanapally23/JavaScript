// destruturing  assignment is used to unpack values from an array or propertir=es from object into distnict variables.
// it is used to assign values from an array or object to variables in a single statement.
let arr = [5,6,7,8,9,99,1]
let [a,b,c,d,e,f,g] = arr;
console.log(a,b,c,d,e,f,g);
// output: 5 6 7 8 9 99 1
// destruturing  assignment is used to unpack values from an array or properties from object into distinct variables.
//here, each elemt of the array is assigned to each variable in the same order. if the array has more elements than the variables, the remaining elements are ignored.
// if the array has less elements than the variables, the remaining variables are assigned undefined.
let arr1 = [5,6,7,8,9,99,1]
let [q,w,r] = arr1;
console.log(q,w,r);
// output: 5 6 7
// here, remained elements of are ignored.

let arr2 = [11,22,33,44,55]
let [x, ...rest]=arr2
console.log(x,rest);
// output: 11 [ 22, 33, 44, 55 ]
// here, rest is an array that contains all the elements of arr2 except the elements which are assigned to the variables.

// we can also skip the values in the array
let arr3 = [5,6,7,8,9,99,1]
let [j, ,l, ,k, ,...rest]=arr3
console.log(j,l,k,rest);
// output will be : 5 7 9 [ 1 ]
// here, we are skipping the values in the array by leaving the position empty. So that the element of the array is not assigned to any other variable.


// we can also convert array into an object
let arr4 = [5,6,7,8,9,99,1]
let obj1={...arr4}
console.log(obj1);
// output: { '0': 5, '1': 6, '2': 7 , '3': 8, '4': 9, '5': 99, ' 6': 1 }
// here, we are converting the array into an object by using the spread operator. 
// the index values of the elements will be their keys in the objects, and elements will be their values.
// we can also convert object into an array
let obj2 = {a:5,b:6,c:7,d:8,e:9}
let arr5 = [...Object.values(obj2)]
console.log(arr5);
// output:[5,6,7,8,9]
// here, we are converting the object into an array by using the spread operator and Object.values() method
// the Object.values() method returns an array of a given object's own enumerable property values. 
// we can also convert object into an array with keys
let obj3 = {a:5,b:6,c:7,d:8,e:9}
let arr6 = [...Object.entries(obj3)]
console.log(arr6);
// output: [ [ 'a', 5 ], [ 'b', 6 ], [ ' c', 7 ], [ 'd', 8 ], [ 'e', 9 ] ]
// here, we are converting the object into an array with keys by using the spread operator and Object
// entries() method

// we can also assign an array as an argument and parameter to a function

let arr7 = [2,3,4,5]
function add(a,b,c,d) {
    return a+b+c+d;
}(add(...arr7))
// output:14


// overriding the key value pairs of an object
let obj5={
    name:'abhiram',
    age:20,
    address:'gujarat'
}
console.log({...obj5, name:'ram',age:1});
// output: { name: 'ram', age: 1, address: 'gujarat' }
// here, we are overriding the key value pairs of an object by using the spread operator and object literal syntax
// the key value pairs of the object are overridden by the new key value pairs.
// we can also override the key value pairs of an object by using the Object.assign() method
// we have to call the object first to access the pairs of the object to change.
// if we cal the object after the updating of the pairs, then it will print the object without updating.