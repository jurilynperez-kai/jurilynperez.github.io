const button = document.getElementById("btn");
const text = document.getElementById("text");

button.addEventListener("click", () => {
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    text.style.color = randomColor;
});