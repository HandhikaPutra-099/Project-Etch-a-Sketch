let isRainbowMode = false;
let isMouseDown = false;

document.addEventListener("mousedown", () => {
    isMouseDown = true;
});

document.addEventListener("mouseup", () => {
    isMouseDown = false;
});

function createGrid(size) {
    const grid = document.getElementById("grid");

    grid.innerHTML = "";

    grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${size}, 1fr)`;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.addEventListener("mouseover", drawSquare);
        grid.appendChild(square);
    }
}

function drawSquare(e) {
    if (!isMouseDown) return;

    if (isRainbowMode) {
        const randomColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        e.target.style.backgroundColor = randomColor;
    } else {
        e.target.style.backgroundColor = "black";
    }
}

function changeGridSize() {
    let newSize = prompt("Masukkan ukuran grid (1-100):");
    
    if (newSize === null) return;
    
    newSize = parseInt(newSize);
    
    if (isNaN(newSize) || newSize < 1 || newSize > 100) {
        alert("Masukkan angka antara 1 dan 100!");
        return;
    }
    
    createGrid(newSize);
}

function clearGrid() {
    const squares = document.querySelectorAll(".square");
    squares.forEach(square => {
        square.style.backgroundColor = "white";
    });
}

function toggleRainbowMode() {
    isRainbowMode = !isRainbowMode;
    const rainbowButton = document.getElementById("Rainbow");
    rainbowButton.style.backgroundColor = isRainbowMode ? "#FFD700" : "";
}

createGrid(16);

document.getElementById("Size").addEventListener("click", changeGridSize);
document.getElementById("Clear").addEventListener("click", clearGrid);
document.getElementById("Rainbow").addEventListener("click", toggleRainbowMode);