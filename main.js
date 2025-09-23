function randomRange(n) {
    return Math.floor(Math.random() * n) + 1;
}

let numberSquareInRow = 16;
let borderWidth = 1;
let margin = 1;

const container = document.querySelector('.container');
const createBtn = document.querySelector('#create-btn');

function createSquare(width) {
    const square = document.createElement('div');
    square.classList.add("square");
    square.style.background = '#142325';
    square.style.borderColor = '#1f3b3e';
    square.style.borderStyle = 'solid';
    square.style.borderWidth = borderWidth + 'px';
    square.style.margin = margin + 'px';
    square.style.width = width + 'px';
    square.style.height = width + 'px';
    return square
}

function createGrid() {
    container.innerHTML = '';
    const numberSquare = numberSquareInRow * numberSquareInRow;

    for (let i = 0; i < numberSquare; i++) {
        const width = container.clientWidth / numberSquareInRow - (borderWidth * 2 + margin * 2);
        const square = createSquare(width);

        let opacity = 1;
        let color;

        square.addEventListener("mouseover", (e) => {
            e.target.style.transition = 'none';

            if (opacity > 0.1) {
                console.log(opacity);
                opacity = Math.max(0, opacity - 0.1);
                opacity = parseFloat(opacity.toFixed(1));
                color = `rgba(${randomRange(255)}, ${randomRange(255)}, ${randomRange(255)}, ${opacity})`;
            } else {
                color = `rgba(0, 0, 0, 1)`;
            }

            e.target.style.backgroundColor = color;
        })

        square.addEventListener("mouseleave", (e) => {
            e.target.style.transition = "background-color 0.5s ease";
            e.target.style.backgroundColor = '#142325';
        })

        container.appendChild(square);
    }
}

createBtn.addEventListener('click', (e) => {
    numberSquareInRow = parseInt(prompt("Number square in row: "));

    if (numberSquareInRow > 50) {
        alert('Max 50 square in row!');
        return;
    }

    createGrid();
})

createGrid();