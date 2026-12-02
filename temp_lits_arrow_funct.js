//  a multiline string using template literals
const poem = `Roses are red, Violets are blue, you smell like poo and Js is soo fun.`
console.log(poem);
// a function that uses template literals for HTML generation
// Convert regular functions to arrow functions
 function add(a,b) {
    return a + b;
 }
 console.log(add(5,9));
 
 function doubles(num1) {
    return num1 * 2
 }
 console.log(doubles(10));
 
 // arrow function
 const addition = (a , b) => a + b;
console.log(addition(22,15));

 const square = n => n * 2
console.log(square(4));

const greet = (person) => { let message = `Hello, ${person}`
return message }
console.log(greet("Sammy"));

 // arrow functions with array methods
 const numbers = [1,2,3,4,5,6]

 const double = numbers.map(n => n * 2)
 console.log(double);

 const even = numbers.filter(n => n % 2 ===0)
 console.log(even);

 const total = numbers.reduce((sum, n) => sum + n, 0)
 console.log(total);
 
 
