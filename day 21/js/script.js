
let a = 20;
let b = 10;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** 2);

let scoreCount = 10;
scoreCount += 5;
console.log(scoreCount);

scoreCount++;
console.log(scoreCount);

console.log(10 > 5);
console.log(5 < 10);
console.log(18 >= 18);
console.log(10 <= 10);
console.log(10 === 10);
console.log(10 !== 5);

const age = Number(prompt("Enter your age"));

if (age === 0 || Number.isNaN(age)) {
    console.log("Please enter a valid age.");
} else if (age >= 18) {
    console.log("You can vote.");
} else {
    console.log("You are too young to vote.");
}

const studentScore = Number(prompt("Enter your score"));

if (studentScore < 0 || studentScore > 100 || Number.isNaN(studentScore)) {
    console.log("Please enter a valid score.");
} else if (studentScore >= 70) {
    console.log("Grade A");
} else if (studentScore >= 60) {
    console.log("Grade B");
} else if (studentScore >= 50) {
    console.log("Grade C");
} else if (studentScore >= 45) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}

let username = "Favour";
let password = "12345";

console.log(username === "Favour" && password === "12345");

let day = "Saturday";

console.log(day === "Saturday" || day === "Sunday");

let isRaining = false;

console.log(!isRaining);
