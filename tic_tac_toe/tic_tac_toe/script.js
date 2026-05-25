const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");

const restartBtn = document.getElementById("restartBtn");

const timerText = document.getElementById("timer");

let board = ["","","","","","","","",""];

let player = "X";
let computer = "O";

let gameActive = true;

let playerScore = 0;
let computerScore = 0;

/* ======================
   LIVES
====================== */

let lives = 3;

const life1 = document.getElementById("life1");
const life2 = document.getElementById("life2");
const life3 = document.getElementById("life3");

/* ======================
   TIMER
====================== */

let seconds = 0;

function startTimer(){

    setInterval(()=>{

        seconds++;

        let mins = Math.floor(seconds / 60);
        let secs = seconds % 60;

        mins = mins < 10 ? "0"+mins : mins;
        secs = secs < 10 ? "0"+secs : secs;

        timerText.innerText = `${mins}:${secs}`;

    },1000);
}

startTimer();

/* ======================
   WIN PATTERNS
====================== */

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

/* ======================
   PLAYER MOVE
====================== */

cells.forEach(cell=>{

    cell.addEventListener("click", ()=>{

        const index = cell.dataset.index;

        if(board[index] !== "" || !gameActive){
            return;
        }

        makeMove(index, player);

        if(checkWinner(player)){
            statusText.innerText = "YOU WON";

            playerScore++;
            playerScoreText.innerText = playerScore;

            gameActive = false;

            return;
        }

        if(checkDraw()){
            statusText.innerText = "DRAW";

            gameActive = false;

            return;
        }

        setTimeout(computerMove,500);

    });

});

/* ======================
   MAKE MOVE
====================== */

function makeMove(index, symbol){

    board[index] = symbol;

    cells[index].innerText = symbol;

    cells[index].classList.add(symbol.toLowerCase());

}

/* ======================
   COMPUTER AI
====================== */

function computerMove(){

    if(!gameActive) return;

    let empty = [];

    board.forEach((cell,index)=>{

        if(cell === ""){
            empty.push(index);
        }

    });

    if(empty.length === 0) return;

    const randomIndex = empty[Math.floor(Math.random() * empty.length)];

    makeMove(randomIndex, computer);

    if(checkWinner(computer)){

        statusText.innerText = "SOUL WON";

        computerScore++;
        computerScoreText.innerText = computerScore;

        loseLife();

        gameActive = false;

        return;
    }

    if(checkDraw()){

        statusText.innerText = "DRAW";

        gameActive = false;
    }
}

/* ======================
   CHECK WINNER
====================== */

function checkWinner(symbol){

    return winPatterns.some(pattern=>{

        return pattern.every(index=>{

            return board[index] === symbol;

        });

    });

}

/* ======================
   DRAW
====================== */

function checkDraw(){

    return board.every(cell=> cell !== "");

}

/* ======================
   LIVES SYSTEM
====================== */

function loseLife(){

    lives--;

    if(lives === 2){
        life3.classList.add("lost");
    }

    if(lives === 1){
        life2.classList.add("lost");
    }

    if(lives === 0){

        life1.classList.add("lost");

        statusText.innerText = "GAME OVER";

        setTimeout(()=>{

            resetEverything();

        },2500);
    }

}

/* ======================
   RESET BOARD
====================== */

function resetBoard(){

    board = ["","","","","","","","",""];

    cells.forEach(cell=>{

        cell.innerText = "";

        cell.classList.remove("x");
        cell.classList.remove("o");

    });

    gameActive = true;

    statusText.innerText = "YOUR MOVE";
}

/* ======================
   FULL RESET
====================== */

function resetEverything(){

    resetBoard();

    playerScore = 0;
    computerScore = 0;

    playerScoreText.innerText = "0";
    computerScoreText.innerText = "0";

    lives = 3;

    life1.classList.remove("lost");
    life2.classList.remove("lost");
    life3.classList.remove("lost");

    seconds = 0;

}

/* ======================
   RESTART BUTTON
====================== */

restartBtn.addEventListener("click", ()=>{

    resetEverything();

});