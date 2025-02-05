// creating a string
let nam="Abhiram"; // we can a string using single quote 
let name1='Manohar';// we can a string using double quote 

console.log(nam,name1);

// properties
console.log(nam.length);// returns the length of the string
console.log(nam.toUpperCase());// returns the string in upper case
console.log(nam.toLowerCase());// returns the string in lower case
console.log(nam.charAt(0)); // returns the first character of the string
console.log(nam.indexOf('a')); // returns the index of the first occurrence of the character '
console.log(nam.lastIndexOf('a')); // returns the index of the last occurrence of the character '
console.log(nam.slice(1,4)); // returns the substring from index 1 to 4
console.log(nam.substring(1,4)); // returns the substring from index 1 to
console.log(nam.slice(2));// returns the substring from index 1 to end
console.log(nam.substring(2));// returns the substring from index 1 to end




// templates: sequence fof words
console.log(`My name is ${nam} and my friend name is ${name1}`);
//${nam}==> using this we can add the value of the variable in the templates. this is known as string interpolation.

// escape sequence
console.log("Hello \\n world \\t this is a \\t tabbed text");

// \n this used for next line
// \t this used for tabbed text
// \b this used for backspace
// \f this used for form feed
// \r this used for carriage return

let n= "abhiram\"s";
console.log(n);

//if we use single/ duuble quote inside the string then we have to use escape sequence to escape the quote.
// we can use backslash("\") to escape the quote.



