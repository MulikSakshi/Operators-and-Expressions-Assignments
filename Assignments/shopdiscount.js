const prompt = require("prompt-sync")();

let totalAmount = prompt("Enter total amount: ")

if (totalAmount > 100) { 
    totalAmount -= totalAmount  * 0.1; 
}

console.log("Discounted total:", totalAmount);