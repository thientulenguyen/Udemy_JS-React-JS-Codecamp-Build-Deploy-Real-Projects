const cells = document.querySelectorAll(".cell");
const gameStatus = document.querySelector("#gameStatus");
const btnRestart = document.querySelector("#btnRestart");
const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;

initializeGame();
function initializeGame() {
    cells.forEach(cell => cell.addEventListener("click", clickCell));
    btnRestart.addEventListener("click", gameRestart);
    gameStatus.textContent = `Turn of ${currentPlayer}`;
    running = true;
}

function clickCell() {
    const cellIndex = this.getAttribute("cellIndex");

    if(options[cellIndex] != "" || !running){
        return;
    }
    cellUpdate(this, cellIndex);
    checkWinner();
}

function cellUpdate(cell, index) {
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
}

function changePlayer() {
    currentPlayer = (currentPlayer == "X")? "0" : "X";
    gameStatus.textContent = `Turn of ${currentPlayer}`;
}

function checkWinner() {
    let winner = false;

    for(let i=0; i<winConditions.length; i++){
        const condition = winConditions[i];
        const cellA = options[condition[0]];
        const cellB = options[condition[1]];
        const cellC = options[condition[2]];
    if (cellA == "" || cellB == "" || cellC == "") {
        continue;
    }
    if (cellA == cellB && cellB == cellC) {
        winner = true;
        break;
    }
    }

    if (winner) {
        gameStatus.textContent = `${currentPlayer} have won!`;
        running = false;
    }
    else if (!options.includes("")){
        gameStatus.textContent = `Game is a Draw!`;
        running = false;
    }
    else{
        changePlayer();
    }
}

function gameRestart() {
    currentPlayer = "X";
    options = ["", "", "", "", "", "", "", "", ""];
    gameStatus.textContent = `Turn of ${currentPlayer}`;
    cells.forEach(cell => cell.textContent = "");
    running.true;
}