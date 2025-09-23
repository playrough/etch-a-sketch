let numberSquareInRow = 16;
let borderWidth = 1;
let margin = 1;

const container = document.querySelector('.container');
const createBtn = document.querySelector('#create-btn');

function createGrid() {
    container.innerHTML = '';

    const numberSquare = numberSquareInRow * numberSquareInRow;

    for (let i = 0; i < numberSquare; i++) {
        const square = document.createElement('div');
        square.classList.add("square");
        square.style.background = '#142325';
        square.style.borderColor = '#1f3b3e';

        square.style.borderStyle = 'solid';
        square.style.borderWidth = borderWidth + 'px';
        square.style.margin = margin + 'px';

        const width = container.clientWidth / numberSquareInRow - (borderWidth * 2 + margin * 2);

        square.style.width = width + 'px';
        square.style.height = width + 'px';

        square.addEventListener("mouseover", (e) => {
            e.target.style.transition = 'none';
             e.target.style.backgroundColor = '#00e676';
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