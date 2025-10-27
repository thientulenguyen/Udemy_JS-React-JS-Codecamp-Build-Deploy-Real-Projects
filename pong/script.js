const gameContainer = document.querySelector("#gameContainer");
const ctxt = gameContainer.getContext("2d");
const gameScore = document.querySelector("#gameScore");
const btnRestart = document.querySelector("#btnRestart");
const containerWidth = gameContainer.width;
const containerHeight = gameContainer.height;
const containerColor = "green";
const paddleAColor = "blue";
const paddleBColor = "red";
const paddleBorder = "black";
const ballColor = "white";
const ballBorderColor = "black";
const ballRadius = 12.5;
const paddSpeed = 50;
let ballSpeed = 1;
let xBall = containerWidth/2;
let yBall = containerHeight/2;
let xBallDirection = 0;
let yBallDirection = 0;
let playerAScore = 0;
let playerBScore = 0;
let paddleA = {
    width: 25,
    height: 100,
    x:0,
    y:0
}
let paddleB = {
    width: 25,
    height: 100,
    x: containerWidth - 25,
    y: containerHeight -100
}

window.addEventListener("keydown", redirectBallMove);
btnRestart.addEventListener("click", gameRestart);
startGame();
showPaddles();

function startGame() {
    createBall();
    nextStep();
}

function nextStep() {
    setTimeout(() => {
        clearContainer();
        showPaddles();
        moveBall();
        showBall(xBall, yBall);
        ballConlision();
        nextStep();
    }, 15)
}

function clearContainer() {
    ctxt.fillStyle = containerColor;
    ctxt.fillRect(0, 0, containerWidth, containerHeight);
}

function showPaddles() {
    ctxt.strokeStyle = paddleBorder;

    ctxt.fillStyle = paddleAColor;
    ctxt.fillRect(paddleA.x, paddleA.y, paddleA.width, paddleA.height);
    ctxt.strokeRect(paddleA.x, paddleA.y, paddleA.width, paddleA.height);

    ctxt.fillStyle = paddleBColor;
    ctxt.fillRect(paddleB.x, paddleB.y, paddleB.width, paddleB.height);
    ctxt.strokeRect(paddleB.x, paddleB.y, paddleB.width, paddleB.height);
}

function createBall() {
    ballSpeed = 1;

    if(Math.round(Math.random()) == 1){
        xBallDirection = 1;
    }
    else{
        xBallDirection = -1;
    }

    if(Math.round(Math.random()) == 1){
        yBallDirection = 1;
    }
    else{
        yBallDirection = -1;
    }

    xBall = containerWidth / 2;
    yBall = containerWidth / 2;

    showBall(xBall, yBall);
}

function moveBall() {
    xBall += (ballSpeed * xBallDirection);
    yBall += (ballSpeed * yBallDirection);
}

function showBall(xBall, yBall) {
    ctxt.fillStyle = ballColor;
    ctxt.strokeStyle = ballBorderColor;
    ctxt.lineWidth = 2;
    ctxt.beginPath();
    ctxt.arc(xBall, yBall, ballRadius, 0, 2*Math.PI);
    ctxt.stroke();
    ctxt.fill();
}

function ballConlision() {
    if(yBall <= 0 + ballRadius){
        yBallDirection *= -1;
    }
    if(yBall >= containerHeight - ballRadius){
        yBallDirection *= -1;
    }

    if(xBall <= 0){
        playerBScore += 1;
        countScores();
        createBall();
        return;
    }
    if(xBall >= containerWidth){
        playerAScore += 1;
        countScores();
        createBall();
        return;
    }

    if(xBall <= (paddleA.x + paddleA.width + ballRadius)){
        if(yBall > paddleA.y && yBall < paddleA.y +paddleA.height){
            xBall = (paddleA.x + paddleA.width) + ballRadius;
            xBallDirection *= -1;
            ballSpeed += 1;
        }
    }

    if(xBall >= (paddleB.x + ballRadius)){
        if(yBall > paddleB.y && yBall < paddleB.y + paddleB.height){
            xBall = paddleB.x - ballRadius;
            xBallDirection *= -1;
            ballSpeed += 1;
        }
    }
}

function redirectBallMove(event) {
    const keyPressed = event.keyCode;
    
    const upPaddleA = 87;
    const downPaddleA = 83;
    const upPaddleB = 38;
    const downPaddleB = 40;

    switch (keyPressed) {
        case(upPaddleA):
            if(paddleA.y > 0){
                paddleA.y -= paddSpeed;
            }
            break;
        case(downPaddleA):
            if(paddleA.y < containerHeight - paddleA.height){
                paddleA.y += paddSpeed;
            }
            break;
        case(upPaddleB):
            if(paddleB.y > 0){
                paddleB.y -= paddSpeed;
            }
            break;
        case(downPaddleB):
            if(paddleB.y < containerHeight - paddleB.height){
                paddleB.y += paddSpeed;
            }
            break;
    }
}

function countScores() {
    gameScore.textContent = `${playerAScore} : ${playerBScore}`
}
function gameRestart() {
    playerAScore = 0;
    playerBScore = 0;
    paddleA = {
        width: 25,
        height: 100,
        x: containerWidth -25,
        y: containerHeight-100
    }
    paddleB = {
        width: 25,
        height: 100,
        x: containerWidth -25,
        y: containerHeight-100
    }
    ballSpeed = 1;
    xBall = 0;
    yBall = 0;
    xBallDirection = 0;
    yBallDirection = 0;
    countScores();
    startGame
}