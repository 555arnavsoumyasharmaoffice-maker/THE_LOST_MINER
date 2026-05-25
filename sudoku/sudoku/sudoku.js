const puzzle = [

    [5,3,0,0,7,0,0,0,0],
    [6,0,0,1,9,5,0,0,0],
    [0,9,8,0,0,0,0,6,0],

    [8,0,0,0,6,0,0,0,3],
    [4,0,0,8,0,3,0,0,1],
    [7,0,0,0,2,0,0,0,6],

    [0,6,0,0,0,0,2,8,0],
    [0,0,0,4,1,9,0,0,5],
    [0,0,0,0,8,0,0,7,9]
];

const solution = [

    [5,3,4,6,7,8,9,1,2],
    [6,7,2,1,9,5,3,4,8],
    [1,9,8,3,4,2,5,6,7],

    [8,5,9,7,6,1,4,2,3],
    [4,2,6,8,5,3,7,9,1],
    [7,1,3,9,2,4,8,5,6],

    [9,6,1,5,3,7,2,8,4],
    [2,8,7,4,1,9,6,3,5],
    [3,4,5,2,8,6,1,7,9]
];

const board = document.getElementById("board");

let selectedCell = null;
let selectedNumber = null;

let lives = 3;

/* CREATE BOARD */

for(let row = 0; row < 9; row++){

    for(let col = 0; col < 9; col++){

        const cell = document.createElement("div");

        cell.classList.add("cell");

        cell.dataset.row = row;
        cell.dataset.col = col;

        if(puzzle[row][col] !== 0){

            cell.innerText = puzzle[row][col];
            cell.classList.add("fixed");
        }

        cell.addEventListener("click", () => {

            // FIX: Don't allow selecting a fixed/pre-filled cell
            if(cell.classList.contains("fixed")) return;

            document.querySelectorAll(".cell")
            .forEach(c => c.classList.remove("selected"));

            cell.classList.add("selected");

            selectedCell = cell;
        });

        board.appendChild(cell);
    }
}

/* SELECT NUMBER */

function selectNumber(num){

    selectedNumber = num;

    if(selectedCell &&
       !selectedCell.classList.contains("fixed")){

        // Don't overwrite a correctly placed cell
        if(selectedCell.style.color === "rgb(0, 255, 153)") return;

        let row = selectedCell.dataset.row;
        let col = selectedCell.dataset.col;

        selectedCell.innerText = num;

        if(num != solution[row][col]){

            selectedCell.style.color = "red";

            // Only lose a life if this cell hasn't been penalized yet.
            // This prevents draining multiple lives by re-entering wrong
            // answers in the same cell over and over.
            if(!selectedCell.dataset.penalized){
                selectedCell.dataset.penalized = "true";
                loseLife();
            }

        }else{

            // Correct answer — clear any penalty flag and turn green
            selectedCell.style.color = "#00ff99";
            delete selectedCell.dataset.penalized;
        }
    }
}

/* KEYBOARD SUPPORT — FIX: allow typing numbers 1-9 to fill selected cell */

document.addEventListener("keydown", (e) => {

    const num = parseInt(e.key);

    if(num >= 1 && num <= 9){
        selectNumber(num);
    }
});

/* LIVES */

function loseLife(){

    // FIX: Decrement first so the right heart fades, and guard against going below 0
    if(lives <= 0) return;

    if(lives === 3){

        document.getElementById("heart3").style.opacity = "0.2";
    }

    else if(lives === 2){

        document.getElementById("heart2").style.opacity = "0.2";
    }

    else if(lives === 1){

        document.getElementById("heart1").style.opacity = "0.2";

        setTimeout(() => alert("GAME OVER — Refresh to play again!"), 100);
    }

    lives--;
}

/* SUBMIT */

function checkBoard(){

    let complete = true;
    let hasErrors = false;

    document.querySelectorAll(".cell").forEach(cell => {

        if(cell.innerText === "" || cell.innerText === "0"){
            complete = false;
        }

        // FIX: Also check for red (wrong) cells
        if(cell.style.color === "red"){
            hasErrors = true;
        }
    });

    if(!complete){

        alert("Sudoku Incomplete! Fill in all cells first.");

    } else if(hasErrors){

        alert("Some answers are incorrect. Keep trying!");

    } else {

        alert("🎉 YOU WON! Congratulations!");
    }
}

/* TIMER */

let seconds = 0;

setInterval(() => {

    seconds++;

    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;

    document.getElementById("timer").innerText =

        `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;

},1000);
