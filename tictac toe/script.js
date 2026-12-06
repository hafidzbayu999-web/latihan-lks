let boardState = ["", "", "", "", "", "", "", "", "",];
let currentPlayer = "X";
let isGameActive = true;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

const statusDisplay = document.getElementById("status");
const cells = document.querySelectorAll(".cell");
const resetButton = document.getElementById("reset-btn");

function handleCellClick(event) {
    const clickedCell = event.target;
    const cellIndex = parseInt(clickedCell.getAttribute("data-index"), 10);

    if (boardState[cellIndex] !== "" || !isGameActive) {
        return;
    }

    boardState[cellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());
    clickedCell.disabled = true;

    checkResult();
}
function checkResult() {
    let winningCombo = null;

    for (let i = 0; i < winningCombinations.length; i++) {
        const [a, b, c] = winningCombinations[i];

        if (
            boardState[a] !== "" &&
            boardState[a] === boardState[b] &&
            boardState[a] === boardState[c]
        ) {
            winningCombo = [a, b, c];
            break;
        }

        }

        if (winningCombo) {
            statusDisplay.textContent = "Pemain " + currentPlayer + " Menang!";
            isGameActive = false;

            winningCombo.forEach(function (index) {
                cells[index].classList.add("winner");
            });
            cells.forEach(function (cell) {
                cell.disabled = true;
            });
            return;
        }

        if (!boardState.includes("")) {
            statusDisplay.textContent = "permainan seri!";
            isGameActive = false;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "0" : "X";
        statusDisplay.textContent = "Giliran Pemain: " + currentPlayer;
        
}

function resetGame() {
    boardState = ["", "", "", "", "", "", "", "", "",];
    currentPlayer = "X";
    isGameActive = true;
    statusDisplay.textContent = "Giliran Pemain: X";

    cells.forEach(function(cell) {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("X","0", "winner");
    });
}

    cells.forEach(function (cell) {
        cell.addEventListener("click", handleCellClick);
    });
    resetButton.addEventListener("click", resetGame);


