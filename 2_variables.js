// these are the primitive datatypes

let a = 10;
let b = "abhi";
let c = true;
let d = null;
let e = undefined;
let f = BigInt(2565222);

{
    let a = 'ram'
    console.log(a);
}

console.log(a);

// object is collection of key and value pairs

let item = {
    name: "ram",
    age: 25,
    village: "kerala",
    isMarried: false
};

// changing the value of a key in the object
item["name"] = "Abhi";
console.log(item["name"]);