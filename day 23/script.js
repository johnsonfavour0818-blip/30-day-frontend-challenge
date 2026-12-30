function greet(name = "friend") {
    return `Hello, ${name}!`;
}

console.log(greet("Favour"));
console.log(greet("Ada"));
console.log(greet());

const add = (a, b) => a + b;

const result = add(10, 5);

console.log(result);

function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

const discountedPrice = calculateDiscount(5000, 10);

console.log(discountedPrice);

function isAdult(age) {
    return age >= 18;
}

if (isAdult(20)) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}

function showAge() {
    const age = 20;
    console.log(age);
}

showAge();
