
document.addEventListener("DOMContentLoaded", function() {

    const heading = document.querySelector("h1");
    const paragraph = document.querySelector("p");
    const button = document.querySelector("#changeButton");
    const list = document.querySelector("#myList");
    const image = document.querySelector("#myImage");

    heading.textContent = "Hello from JavaScript";

    paragraph.textContent = "I can now change webpage content using JavaScript.";

    heading.classList.add("highlight");

    heading.style.fontSize = "30px";

    heading.classList.remove("highlight");

    heading.classList.toggle("highlight");

    image.setAttribute("alt", "A beautiful flower");

    const item1 = document.createElement("li");
    item1.textContent = "Learning JavaScript";

    const item2 = document.createElement("li");
    item2.textContent = "Understanding the DOM";

    const item3 = document.createElement("li");
    item3.textContent = "Building websites";

    list.append(item1, item2, item3);

    document.body.classList.toggle("dark");

    button.textContent = "Mood Changed";

});
