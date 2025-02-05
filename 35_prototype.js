let a={
    name:"abhiram",
    age:20,
    village:"chintha Nekkonda"
}
console.log(a);
// prototype is a specific property of object, which shows the properties of the object we created.
// prototype is a reference to the object from which the object was created.
// prototype is a property of the object which is used to create a new object.
// we can assign a object as a prototype for another object

let p={
    name1:"manohar",
    age1:25,
    village1:"khammam"
}
console.log(p);

a.__proto__=p;
console.log(a.name1);

// here we are assigning the object p as a prototype for object a.
// so now the object a has access to the properties of object p.
// so now we can access the properties of object p using object a.
// this is called prototype chaining.
// prototype chaining is a mechanism in which an object can access the properties of its prototype.
// here, we want to print the "a.name1" but, name1 is not belong to the "object". but, "a" has a prototype which possess that data, so "a" object can access that variable using prototype chaining.