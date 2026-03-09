const prompt = require("prompt-sync")();

let weight = prompt("Enter weight (kg): ") 
let height = prompt("Enter height (m): ")

let bmi = weight / (height * height)
console.log("BMI:", bmi)

if (bmi < 18.5) { 
    console.log("Category: Underweight")
} else if (bm1 >= 18.5 && bmi < 24.9) {
    console.log("Category: Normal weight")
}else if (bmi >= 25 && bmi < 29.9) {
    console.log("Category: Overweight")
}else { 
    console.log("Category: Obesity")}