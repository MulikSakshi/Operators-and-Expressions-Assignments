const prompt = require("prompt-sync")();

let mathscore = prompt("Enter Math score:")
let sciencescore = prompt("Enter science score:")

let isEligible = (mathscore >= 90) && (sciencescore >= 85)
console.log("Scholarship Eligibility:",isEligible)