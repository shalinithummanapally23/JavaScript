// cookies are the small strings which are stored in the browser directly. we can able to update, modify those strings and also add our custom strings to browser.
// cookies are used to store the user information like username, password, email etc.
// cookies are used to store the user preferences like language, font size etc.
document.cookie // this will return  the cookies which are stored in the browser.

Document.cookie="name=abhiram"// this will add a new cookie to the browser with the name "name" and value "abhiram"

// we can also update the existing cookie by using the document.cookie="name=manohar"
document.cookie="name=manohar"
let a=document.cookie
console.log(a);

//local storage is the key value pair which is stored in the browser. we can able to store the string, number, boolean, array, object etc.
// local storage is used to store the user information like username, password, email etc.
let b=prompt("enter the value of a:");
let c=prompt("enter the value of b:");
localStorage.setItem(b,c);
console.log(`the value of key ${b} is ${c}`);
localStorage.getItem("b")
localStorage.removeItem("b")
localStorage.clear() // this will clear all the items from the local storage.