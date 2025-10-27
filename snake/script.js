const gameContainer = document.querySelector("#gameContainer");
const ctxt = gameContainer.getContext("2d");
const gameScore = document.querySelector("#gameScore");
const btnRestart = document.querySelector("#btnRestart");
const containerWidth = gameContainer.width;
const containerHeight= gameContainer.height;
const boardBackground = "yellow";
const snakeColor = "green";
const snakeBorder = "greenyellow";
const snakeFood = "red";
const unitSize = 30;
let running = false;
let xVelocity = unitSize;
let yVelocity = 0;
let xFood;
let yFood;
let score = 0;
let snake = [
    {x:unitSize*4, y:0},
    {x:unitSize*3, y:0},
    {x:unitSize*2, y:0},
    {x:unitSize, y:0},
    {x:0, y:0},
]

window.addEventListener("keydown", redirectSnakeMove)
btnRestart.addEventListener("click", gameRestart);
startGame();

function startGame() {
    running = true;
    gameScore.textContent = score;
    buildFood();
    showFood();
    nextStep();
}

function nextStep() {
    if(running) {
        setTimeout(() => {
            clearContainer();
            showFood();
            moveSnake();
            showSnake();
            gameOver();
            nextStep();
        }, 100)
    }
    else {
        endGame();
    }
}

function clearContainer() {
    ctxt.fillStyle = boardBackground;
    ctxt.fillRect(0, 0, containerWidth, containerHeight);
}

function buildFood() {
    function eatFood(min, max) {
        const randFood = Math.round((Math.random() * (max - min) +min)/unitSize) * unitSize;
        return randFood;        
    }

    xFood = eatFood(0, containerWidth - unitSize);
    yFood = eatFood(0, containerWidth - unitSize);
}

function showFood() {
    ctxt.fillStyle = snakeFood;
    ctxt.fillRect(xFood, yFood, unitSize, unitSize);
}

function moveSnake() {
    const snakeHead = {x: snake[0].x + xVelocity, y: snake[0].y + yVelocity};
    snake.unshift(snakeHead);

    if(snake[0].x == xFood && snake[0].y == yFood){
        score += 1;
        gameScore.textContent = `Point(s) = ${score}`;
        buildFood();
    }
    else{
        snake.pop();
    }
}

function showSnake() {
    ctxt.fillStyle = snakeColor;
    ctxt.strokeStyle = snakeBorder;

    snake.forEach(snakePart => {
        ctxt.fillRect(snakePart.x, snakePart.y, unitSize, unitSize);
        ctxt.strokeRect(snakePart.x, snakePart.y, unitSize, unitSize);
    })
}

function redirectSnakeMove(event) {
    const keyPressed = event.keyCode;

    const LEFT = 37;
    const UP = 38;
    const RIGHT = 39;
    const DOWN = 40;

    const moveUP = (yVelocity == -unitSize);
    const moveDOWN = (yVelocity == unitSize);
    const moveRIGHT = (xVelocity == unitSize);
    const moveLEFT = (xVelocity == -unitSize);

    switch (true) {
        case (keyPressed == LEFT && !moveRIGHT):
            xVelocity = -unitSize;
            yVelocity = 0;
            break;
        case (keyPressed == UP && !moveDOWN):
            xVelocity = 0;
            yVelocity = -unitSize;
            break;
        case (keyPressed == RIGHT && !moveLEFT):
            xVelocity = unitSize;
            yVelocity = 0;
            break;
        case (keyPressed == DOWN && !moveUP):
            xVelocity = 0;
            yVelocity = unitSize;
            break;    
        default:
            break;
    }
}

function gameOver() {
    switch (true) {
        case (snake[0].x < 0):
            running = false;
            break;
        case (snake[0].x >= containerWidth):
            running = false;
            break;
        case (snake[0].y < 0):
            running = false;
            break;
        case (snake[0].y >= containerHeight):
            running = false;
            break;
        default:
            break;
    }

    for (let i = 1; i < snake.length; i += 1) {
        if(snake[i].x == snake[0].x && snake[i].y == snake[0].y){
            running = false;
        }
    }
}

function endGame() {
    ctxt.font = "50px Cursive";
    ctxt.fillStyle = "Blue";
    ctxt.fillText("GAME OVER!", containerWidth/7, containerHeight/2);
    gameScore.textContent = "";
    gameScore.textContent = `You Earned ${score} Point(s)`;
    running = false;
}

function gameRestart() {
    score = 0;
    xVelocity = unitSize;
    yVelocity = 0;
    snake = [
        {x:unitSize*4, y:0},
        {x:unitSize*3, y:0},
        {x:unitSize*2, y:0},
        {x:unitSize, y:0},
        {x:0, y:0},
    ]
    startGame();
}