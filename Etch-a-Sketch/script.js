const container = document.querySelector("#container");
const button = document.querySelector("#resize");

function createGrid(size) {
    container.innerHTML = "";

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = (100 / size) + "%";
        square.style.height = (100 / size) + "%";
        square.style.opacity = 0;

        let opacity = 0;

        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor =
                `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`;

            opacity = Math.min(opacity + 0.1, 1);
            square.style.opacity = opacity;
        });

        container.appendChild(square);
    }
}

button.addEventListener("click", () => {
    let size = prompt("Enter squares per side (1-100):");

    if (size === null || size.trim() === "") return;

    size = Number(size);

    if (Number.isInteger(size) && size >= 1 && size <= 100) {
        createGrid(size);
    } else {
        alert("Please enter a number between 1 and 100!");
    }
});

createGrid(16);