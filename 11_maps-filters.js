//maps and filters
let a=[11,22,33,44,55,66,77,88,99,];
let b=a.map((value,index,array)=>{
    console.log(value,index,array)
    return value+index;
})
console.log(b);

//map takes value, index, array as an parameters
//map returns a new array with the results of applying the provided function on every element in this array
//map does not change the original array
//value refers to the current element
//index refers to the index of the current element
//array refers to the array the current element belongs to
// we can create a new array using this method and also we can perform some arithematical operations for them


//filter
let c=[3,6,5,8,7,9,12,15];
let d=c.filter((a)=>{
    return a%3;
})
console.log(d);

//filter method is used to filter the array and return the new array with the elements that pass the test implemented by the provided function.
//filter method does not change the original array
//filter method returns a new array with the elements that pass the test implemented by the provided function.




//reduce method
let e=[1,2,3,4,5];
let f=e.reduce((a1,a2)=>{
    return a1+a2;
})
console.log(f);

//reduce will return a value
//reduce method is used to apply a function against an accumulator and each element in the array (from left to right) to reduce it to a singlevalue.
//reduce method does not change the original array
// reduce method will reduce the array into a single value based on the operation we declared.