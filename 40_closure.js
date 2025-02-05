// closure property in javascript
// it is used to create a new scope for the variables and functions.
// it is used to prevent the variables and functions from being accessed globally.
function x(){
    let a = 10;
    console.log(a);
    function y(){
        let a = 20;
        console.log(a);
        function z(){
            let a = 30;
            console.log(a);
        }
        z();
    }
    y();
}
x();


// we can also create the functions inside a object.
// it is also a type of closure.
let obj = {
    name:"Abhiram",
    grade:10,
    age:20,
    show:function(){
        console.log(this.name,this.grade);// here, this will represnt the variables which are belong to that object. If we create another function inside that function this keyword won't work there. because this keyword will point to the global object. by declaring another function that will be the windows object.

    }
}
console.log(obj.show());


let obj2={
    name:"Abhiram",
    grade:10,
    age:20,
    show:function(){
        console.log(this.name,this.grade);
        let that=this;
        function inner(){
            console.log(that.name,that.grade);
 }
 inner()
}
}
console.log(obj2.show());
// here we assigned that window object to a global variable that. so that we can access the variables of the object inside the inner function.