// we are here to see, how to interact with the browser.
// we use prompt, alert, conform.
// we use document object to interact with the dom.
let a =prompt("Enter your name");
// prompt is a method which is used to take the input from the user.

// we can also give the default value to the prompt method.
let b = prompt("Enter your name", "Abhiram");
// by default your name will be Abhiram.

//alert is used to show the message to the user.
alert("your name is "+a);
// we use confirm to show the message to the user and ask for the confirmation.

//Conform
// conform method is used to take the response of the user, whether it has to proceed or not. if the user click on ok then it will return true and if the user click on cancel then it will false.

let c=confirm("let me know if you want to proceed");
if(c==true){
    alert("we will proceed");
}
else{
    alert("we will not proceed");
}