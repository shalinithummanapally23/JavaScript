//classes is a block code, consist of methods and the execution code to execute.
//we can use classes to create objects, and we can use objects to call methods and access properties

class car{
    model(name){
        this.name=name
        m=this.name
        console.log("car model is:",m);
    }

    year_released(year){
        this.year=year
        console.log("car was released in:",this.year);
    }

    car_age(year){
      this.year=year
      let age = 2025 -this.year
      console.log("the age of the car is:",age);
    }
}

let my_car=new car()
my_car.model("mustang")
my_car.year_released(2022)
my_car.car_age(2022)

// here we have created a class called car, and we have created an object called my_car from the class car
// we have called the methods model, year_released, and car_age from the object my_car
// we also assigned arguments to the methods in the class. we use "this" keyword to access this arguments insdie the method, because these arguments are properties of the object my_car.
// we can create multiple objects for a single class.
let our_car=new car()
our_car.model("lambo")
our_car.year_released("1898")
our_car.car_age("1898")


//constructor is a special method in a class that is automatically called when an object is created from the class.
//we can use constructor to assign default values to the properties of the object.
//if we create 3 objects,constructors will be called 3 times.

class student{
    constructor(name,age,grade){
        this.name=name
        this.age=age
        this.grade=grade
    }
    details(){
        console.log("Student details:",this.name,this.age,this.grade);
    }
}
let abhiram = new student("abhiram",20,10)
abhiram.details()

// method overriding in classes 
class office{
    constructor(name,age,time){
        this.name=name
        this.age=age
        this.time=time
    }
    login(){
        console.log(`${this.name} has logged in at ${this.time}`);
    }
    cancel(){
        console.log(`${this.age} is the person of the employee`);
    }
}

class office_manager extends office{
    login(){
        console.log(`${this.name} has logged in at ${this.time} and is now available for next shift`)
        super.login()
    }
}
// method overriding is a feature of oop where a subclass provides a different implementation of a method that is already provided in its superclass.
// here we have created a class called office and a subclass called office_manager 
// in the subclass office_manager we have overridden the login method of the superclass office
//Method overriding in JavaScript is a concept where a subclass provides a specific implementation of a method that is already defined in its superclass. This allows the subclass to customize or completely replace the behavior of the inherited method
let obj = new office_manager("abhiram",20,"9am")
obj.login()
obj.cancel()// we can access the methods of parentclass using the object of the child class.

// we can access the methods of parent class with same name using super keyword

//method overriding constructor
// if the constructor is not created in the child class, then the constructor of the parent class will be called automatically.
// if the constructor is created in the child class, then the constructor of the parent class will not be called automatically.
// to call the constructor of parent class in the child class, we use the super keyword. We have to call the parent constructor before the child constructor is called. If we don't call the parent constructor, then it will throw an error. before using of "this" keyword in the child class constructor, we have to call the parent class constructor using super() method.

class college{ 
    constructor(name,age,grade){
        this.name=name
        this.age=age
        this.grade=grade
        console.log(`${this.name} ${this.age} ${this.grade} constructor is calling in superclass`);
}
    student(){
        console.log(`${this.name} is a student of ${this.grade} grade`);
    }


}

class student extends college{
    constructor(name,age,grade,marks){
        super(name,age,grade)// we have to call the parent class constructor before using the "this" keyword in the child class constructor
        this.marks=marks
        console.log(`${this.name} ${this.age} ${this.grade} ${this.marks} constructor is calling in subclass`);
}
    student_details(){
        console.log(`${this.name} is a student of ${this.grade} grade and has scored ${this.marks}`)
    }
}
// here we have created a class called college and a subclass called student.
// in the subclass student we have overridden the constructor of the superclass college.
// we have used the super keyword to call the constructor of the parent class in the child class constructor
let obj1 = new student("abhiram",20,"10th",90)

obj.student()
obj.student_details()


// static methods 
// static methods are the methods that are used to perform some operations on the class itself.
// static methods are used to perform some operations on the class itself.
class money{
    constructor(name){
        this.name=name
        console.log(`constructor is calling ${this.name}`);
    }
    static add(a,b){
        return a+b
    }
}
// here we have created a class called money and a static method called add.
// we have used the static keyword to declare the add method as a static method.
let obj2 = new money("abhiram")
console.log(money.add(10,20)) // here we have called the static method add using
// the class name money and not the object name obj2
// we can call the static method using the class name or the object name but it is recommended to use the class
// name to call the static method.
// static methods can call in the static methods but not in the instance methods.we can also assign that to a variable
// and then call it.
let a =money.add(10,33)
console.log(a);

//setters and getters methods
// setters and getters are used to get and set the values of the properties of the class.
// setters are used to set the values of the properties of the class.
// getters are used to get the values of the properties of the class.
class person{
    constructor(name,age){
        this.name=name
        this.age=age
        }
    get get_name(){
        return this.name
    }
    set set_name(newName){
        this.name=newName
        console.log(this.name);
    }
}
// here we have created a class called person and a getter method called abhi and a setter method
// called abhi.
let obj3 = new person("abhiram",20)
console.log(obj3.get_name) // here we have called the getter method abhi using the object
// name obj3
obj3.set_name="abhishek" // here we have called the setter method abhi using

// while calling the getter method we shouldn't use the parenthesis for that "obj3.abhi" is the correct way. if we use the parenthesis then it will call the method and return the value of the method and not the value of the property.
// while calling the setter method we should use the parenthesis for that "obj3.abhi1("newName") " is the correct way. if we don't use the parenthesis then it will call the method and return the value of the method and not the value of the property.
// we can also use the bracket notation to call the getter and setter methods.
console.log(obj3["abhi"])
obj3["abhi1"]="abhishek"
// we can also use the bracket notation to call the getter and setter methods.
obj3.abhi="abhiram" // is the correct method to set the value to the property.
