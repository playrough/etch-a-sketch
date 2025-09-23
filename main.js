// ===== Configuration =====
const MAX_SQUARES = 50;
const BORDER_WIDTH = 1;
const MARGIN = 1;

// ===== DOM Elements =====
const container = document.querySelector('.container');
const createBtn = document.querySelector('#create-btn');

let numberSquareInRow = 16;

// ===== Utility Functions =====
function randomRange(max) {
    return Math.floor(Math.random() * max) + 1;
}

// ===== Square Creation =====
function createSquare(size) {
    const square = document.createElement('div');

    Object.assign(square.style, {
        backgroundColor: '#142325',
        border: `${BORDER_WIDTH}px solid #1f3b3e`,
        margin: `${MARGIN}px`,
        width: `${size}px`,
        height: `${size}px`,
    });

    square.dataset.opacity = "1";
    square.addEventListener("mouseover", handleMouseOver);

    return square;
}

// ===== Grid Creation =====
function createGrid() {
    container.innerHTML = '';

    const totalSquares = numberSquareInRow * numberSquareInRow;
    const squareSize = container.clientWidth / numberSquareInRow - (BORDER_WIDTH * 2 + MARGIN * 2);

    for (let i = 0; i < totalSquares; i++) {
        container.appendChild(createSquare(squareSize));
    }
}

// ===== Event Handlers =====
function handleMouseOver(e) {
    const square = e.target;
    square.style.transition = 'none';

    let opacity = parseFloat(square.dataset.opacity);

    if (opacity <= 0.1) {
        square.style.backgroundColor = 'rgba(0, 0, 0, 1)';
        return;
    }

    opacity = +(opacity - 0.1).toFixed(1);
    square.dataset.opacity = opacity.toString();

    const r = randomRange(255);
    const g = randomRange(255);
    const b = randomRange(255);

    square.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

function handleCreateGrid() {
    const input = prompt(`Enter the number of squares per row (maximum ${MAX_SQUARES}):`);
    const newSize = parseInt(input, 10);

    if (isNaN(newSize) || newSize <= 0) {
        alert('❌ Please enter a valid positive number.');
        return;
    }
    if (newSize > MAX_SQUARES) {
        alert(`⚠️ The maximum allowed is ${MAX_SQUARES} squares per row. Please try again.`);
        return;
    }

    numberSquareInRow = newSize;
    createGrid();
}

// ===== Initialization =====
createBtn.addEventListener('click', handleCreateGrid);
createGrid();