const games = ['rock','paper','scissors'];

const playerWindow = document.getElementById("playerWindow");
const computerWindow = document.getElementById("computerWindow");
const resultWindow = document.getElementById("resultWindow");
const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");

let player = 0;
let computer = 0;

function playGame(playerChoice){
    const computerChoice = games[Math.floor(Math.random() * 3)];

    let result = "";
    if(playerChoice === computerChoice){
        result = "IT'S A TIE!";
    }
    else {
        switch (playerChoice) {
            case 'rock':
                result = (computerChoice === 'scissors') ? "YOU WIN!" : "YOU LOSE!";
                break;
            case 'paper':
                result = (computerChoice === 'rock') ? "YOU WIN!" : "YOU LOSE!";
                break;
            case 'scissors':
                result = (computerChoice === 'paper') ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }
    playerWindow.textContent = `PLAYER: ${playerChoice}`;
    computerWindow.textContent = `COMPUTER: ${computerChoice}`;
    resultWindow.textContent = result; 
    
    resultWindow.classList.remove("winner", "looser")

    switch (result) {
        case "YOU WIN!":
            player++;
            playerScore.textContent = player;
            resultWindow.classList.add("winner")
            break;
        case "YOU LOSE!":
            computer++;
            computerScore.textContent = computer;
            resultWindow.classList.add("looser")
            break;
    }
}