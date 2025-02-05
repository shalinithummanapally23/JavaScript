

let d= 10;
if(d>20){
    console.log("d is greater than 20");
}
else{
    console.log("d is less than or equal to 20");
}



let a = prompt("what is your age?");
a = Number.parseInt(a);

if (a < 0) {
    alert("you are not born yet");
}
else if (a > 0 && a <= 10) {
    alert("you are a kid");
}
else if (a > 10 && a <= 20) {
    alert("you are a teenager");
}
else {
    alert("enter your age");
}


//Switch Case

let b ="abhiram";
switch(b){
    case "abhiram":
        console.log("name:",b);
        break;
    case "sai":
        console.log("name:",b);
        break;
    case "ram":
        console.log("name:", b);
        break;
    default:
        console.log("your name is barre");
        break;
}

//ternary operator

let c=prompt("enter your age?");
console.log("you are a", c<18?"kid":"adult" );