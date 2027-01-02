
const display = document.querySelector("#display");

const addButton = document.querySelector("#addButton");
const subtractButton = document.querySelector("#subtractButton");
const resetButton = document.querySelector("#resetButton");

let count = 0;

addButton.addEventListener("click", function() {
    count++;
    display.textContent = count;
});

subtractButton.addEventListener("click", function() {
    count--;
    display.textContent = count;
});

resetButton.addEventListener("click", function() {
    count = 0;
    display.textContent = count;
});

const nameInput = document.querySelector("#nameInput");
const preview = document.querySelector("#preview");

nameInput.addEventListener("input", function() {
    preview.textContent = "Hello, " + nameInput.value + "!";
});

const form = document.querySelector("#signupForm");
const message = document.querySelector("#message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();

    if (name === "" || !email.includes("@")) {
        message.textContent = "Please enter your name and a valid email.";
        message.className = "error";
    } else {
        message.textContent = "Thanks, " + name + "! You are signed up.";
        message.className = "success";

        form.reset();
    }
});
