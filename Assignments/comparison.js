const prompt = require("prompt-sync")();

let num1 = prompt("Enter the first number:")
let num2 = prompt("Enter the second number:")

console.log("Is first number is greater than second?",num1 > num2)
console.log("Is first number is less than second?",num1 < num2)
console.log("Are the two numbers are equal",num1 === num2)