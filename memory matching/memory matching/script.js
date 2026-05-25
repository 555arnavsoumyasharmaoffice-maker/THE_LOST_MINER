const board = document.getElementById("board");

const images = {
    1: "images/img1.png",
    2: "images/img2.png",
    3: "images/img3.png",
    4: "images/img4.png",
    5: "images/img5.png"
};

let cards = [];
let flipped = [];
let lock = true;
let lives = 3;

/* TIMER */
let seconds = 0;
let timerInterval = null;

function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        updateTimer();
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function resetTimer() {
    seconds = 0;
    updateTimer();
}

function updateTimer() {
    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;

    mins = mins < 10 ? "0" + mins : mins;
    secs = secs < 10 ? "0" + secs : secs;

    document.getElementById("timerBox").innerHTML = `⏱ ${mins}:${secs}`;
}

function updateLives() {
    document.getElementById("livesBox").innerHTML = "❤️".repeat(lives);
}

function createBoard() {
    cards = [];

    for (let i = 1; i <= 5; i++) {
        cards.push({ value: i, revealed: true, matched: false });
        cards.push({ value: i, revealed: true, matched: false });
    }

    cards.sort(() => Math.random() - 0.5);

    renderBoard();

    setTimeout(() => {
        cards.forEach(card => card.revealed = false);
        lock = false;
        renderBoard();
        startTimer();
    }, 4000);
}

function renderBoard() {
    board.innerHTML = "";

    cards.forEach((card, index) => {
        const cell = document.createElement("div");
        cell.classList.add("card");

        if (card.revealed || card.matched) {
            const img = document.createElement("img");
            img.src = images[card.value];
            cell.appendChild(img);
        }

        cell.addEventListener("click", () => flipCard(index));
        board.appendChild(cell);
    });
}

function flipCard(index) {
    if (lock || cards[index].revealed || cards[index].matched) return;

    cards[index].revealed = true;
    flipped.push(index);

    renderBoard();

    if (flipped.length === 2) {
        lock = true;

        setTimeout(() => {
            const [a, b] = flipped;

            if (cards[a].value === cards[b].value) {
                cards[a].matched = true;
                cards[b].matched = true;
            } else {
                cards[a].revealed = false;
                cards[b].revealed = false;

                lives--;
                updateLives();

                if (lives === 0) {
                    stopTimer();
                    document.getElementById("gameOverPopup").classList.remove("hidden");
                    return;
                }
            }

            flipped = [];
            lock = false;
            renderBoard();

            if (cards.every(card => card.matched)) {
                stopTimer();
                document.getElementById("finalTime").innerHTML = `Time: ${document.getElementById("timerBox").innerText}`;
                document.getElementById("winPopup").classList.remove("hidden");
            }

        }, 1000);
    }
}

function restartGame() {
    stopTimer();
    resetTimer();
    location.reload();
}

updateLives();
resetTimer();
createBoard();