const hobbies = ["Reading", "Singing", "Coding", "Cooking", "Dancing"];

console.log(hobbies[0]);
console.log(hobbies.length);

hobbies.push("Writing");
hobbies.pop();
hobbies[1] = "Drawing";

console.log(hobbies);

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

for (let i = 1; i <= 12; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}

for (const hobby of hobbies) {
    console.log("I enjoy " + hobby);
}

let countdown = 5;

while (countdown > 0) {
    console.log(countdown);
    countdown--;
}

console.log("Go!");

const numbers = [2, 4, 6, 8, 10];

let total = 0;

for (const number of numbers) {
    total = total + number;
}

console.log("Total: " + total);
