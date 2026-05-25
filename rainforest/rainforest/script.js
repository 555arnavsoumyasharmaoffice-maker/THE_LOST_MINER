// Game Core Global State Machine
let currentStage = "riddle"; // Transitions to: "archery"
let currentAnswer = "";
let stopwatchInterval = null;
let totalSeconds = 0;
let stopwatchStarted = false;
let lives = 3;
let isSolved = false;

// Archery Runtime Variables
let score = 0;
let arrows = 5;
let archerX = 250;
let mouseX = 0;
let mouseY = 0;

const archer = document.querySelector(".archer");
const fruits = document.querySelectorAll(".fruit");
const scoreText = document.getElementById("score");
const arrowsText = document.getElementById("arrows");
const message = document.getElementById("message");

/* ==========================================
   STAGE 1 LOGIC: THE RIDDLE THUNDER
========================================== */

async function fetchRiddle() {
    try {
        const response = await fetch('http://localhost:8000/cgi-bin/server.cgi');
        const data = await response.json();
        
        document.getElementById('riddle-text').innerText = data.question;
        currentAnswer = data.answer.toLowerCase().trim();
        
        createLetterSlots(currentAnswer);
        
        isSolved = false;
        document.getElementById('feedback').innerText = "";
        document.getElementById('answer-input').value = "";
        document.getElementById('answer-input').style.display = "block";
        document.getElementById('submit-btn').style.display = "block";
        document.getElementById('restart-btn').style.display = "none";
    } catch (error) {
        document.getElementById('riddle-text').innerText = "The Forest Spirits are sleeping. (Ensure your C++ Server is running!)";
        console.error(error);
    }
}

function createLetterSlots(answer) {
    const slotsContainer = document.getElementById('letter-slots');
    slotsContainer.innerHTML = "";

    for (let i = 0; i < answer.length; i++) {
        const slot = document.createElement('div');
        if (answer[i] === " ") {
            slot.style.border = "none";
            slot.style.background = "transparent";
            slot.style.width = "15px";
        } else {
            slot.className = "slot";
        }
        slotsContainer.appendChild(slot);
    }
}
function startStopwatch() {

    // ek hi timer chalne do
    if(stopwatchStarted) return;

    stopwatchStarted = true;

    stopwatchInterval = setInterval(() => {

        totalSeconds++;

        const minutes =
        Math.floor(totalSeconds / 60);

        const seconds =
        totalSeconds % 60;

        const timeString =
        (minutes < 10 ? "0" : "") +
        minutes +
        ":" +
        (seconds < 10 ? "0" : "") +
        seconds;


        // RIDDLE TIMER
        const riddleTimer =
        document.getElementById(
        "stopwatch-display"
        );

        if(riddleTimer){
            riddleTimer.innerText =
            timeString;
        }


        // ARCHERY TIMER
        const archeryTimer =
        document.getElementById(
        "archery-time"
        );

        if(archeryTimer){
            archeryTimer.innerText =
            timeString;
        }

    },1000);

}

function checkAnswer() {
    if (isSolved || lives <= 0) return;

    const inputElement = document.getElementById('answer-input');
    const userAnswer = inputElement.value.toLowerCase().trim();
    const feedback = document.getElementById('feedback');
    const panel = document.getElementById('main-game-panel');

    if (!userAnswer) {
        feedback.style.color = "#ffaa00";
        feedback.innerText = "Type an answer first!";
        return;
    }

    if (userAnswer === currentAnswer) {
        isSolved = true;
        
        feedback.style.color = "#4caf50";
        feedback.innerHTML = "CONGRATULATIONS!<br>Unlocking the Forest Archery...";
        
        // Reveal letter blocks mapping
        const slots = document.querySelectorAll('.slot');
        let slotIndex = 0;
        for (let i = 0; i < currentAnswer.length; i++) {
            if (currentAnswer[i] !== " ") {
                if (slots[slotIndex]) slots[slotIndex].innerText = currentAnswer[i].toUpperCase();
                slotIndex++;
            }
        }

        document.getElementById('answer-input').style.display = "none";
        document.getElementById('submit-btn').style.display = "none";
        
        // Trigger Stage Sequence Jump
        setTimeout(transitionToArchery, 1500);

    } else {
        lives--;
        updateLivesDisplay();
        
        panel.classList.remove('panel-shake');
        void panel.offsetWidth; 
        panel.classList.add('panel-shake');

        if (lives <= 0) {
            triggerGameOver();
        } else {
            feedback.style.color = "#ff5252";
            feedback.innerText = `Wrong answer! (${lives} Lives Remaining!)`;
        }
    }
}

function updateLivesDisplay() {
    const heartsBox = document.getElementById('hearts-box');
    heartsBox.innerHTML = "";
    for (let i = 0; i < 3; i++) {
        const heartSpan = document.createElement('span');
        heartSpan.className = "heart";
        heartSpan.innerText = i < lives ? "❤️" : "🖤"; 
        heartsBox.appendChild(heartSpan);
    }
}

function triggerGameOver() {
    clearInterval(stopwatchInterval);
    isSolved = true;
    const feedback = document.getElementById('feedback');
    feedback.style.color = "#ff3333";
    feedback.innerHTML = "GAME OVER!<br>The ancient depths have trapped your soul.";
    document.getElementById('riddle-text').innerText = "Trial Failed.";
    document.getElementById('restart-btn').style.display = "block";
    document.getElementById('answer-input').style.display = "none";
    document.getElementById('submit-btn').style.display = "none";
}

function restartGame() {
    lives = 3;
    currentStage = "riddle";
    document.getElementById('archery-stage').style.display = "none";
    document.getElementById('riddle-stage').style.display = "block";
    updateLivesDisplay();
    fetchRiddle();
    startStopwatch();
}

/* ==========================================
   TRANSITION CONTROLLER MECHANICS
========================================== */
function transitionToArchery() {

    currentStage = "archery";

    document.getElementById(
    'riddle-stage'
    ).style.display = "none";

    document.getElementById(
    'archery-stage'
    ).style.display = "block";

    score = 0;
    arrows = 25;

    scoreText.innerHTML = score;
    arrowsText.innerHTML = arrows;

    message.style.display = "none";

    fruits.forEach(
        f => f.style.display = "block"
    );

    updateArcher();
    updateArcheryLives();


    // SAME TIMER VALUE ARCHERY ME DAAL DO
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    const timeString =
        (minutes < 10 ? "0" : "") + minutes +
        ":" +
        (seconds < 10 ? "0" : "") + seconds;

    document.getElementById(
    "archery-time"
    ).innerText = timeString;

}

/* ==========================================
   STAGE 2 LOGIC: FOREST ARCHER ENGINE
========================================== */

document.addEventListener("mousemove", function(e) {
    if (currentStage !== "archery") return;

    mouseX = e.clientX;
    mouseY = e.clientY;

    let archerCenterX = archerX + 120;
    let archerCenterY = window.innerHeight - 220;

    let dx = mouseX - archerCenterX;
    let dy = mouseY - archerCenterY;
    let angle = Math.atan2(dy, dx) * 180 / Math.PI;

    if(angle > 25) angle = 25;
    if(angle < -40) angle = -40;

    archer.style.transform = `rotate(${angle}deg)`;
});

function updateArcher() {
    if (archer) archer.style.left = archerX + "px";
}

document.addEventListener("keydown", function(e) {
    if (currentStage !== "archery") return;

    if(e.key === "a" || e.key === "A") archerX -= 25;
    if(e.key === "d" || e.key === "D") archerX += 25;

    if(archerX < 0) archerX = 0;
    if(archerX > window.innerWidth - 350) archerX = window.innerWidth - 350;

    updateArcher();
});

document.addEventListener("mousedown", function(e) {
    if (currentStage !== "archery") return;
    if(e.button === 0) {
        shootArrow();
    }
});

function shootArrow() {

    if(arrows <= 0 || score === 15 || lives <= 0) return;

    arrows--;
    arrowsText.innerHTML = arrows;

    let arrow = document.createElement("div");
    arrow.classList.add("arrow");

    document.querySelector(".game")
    .appendChild(arrow);

    let arrowX = archerX + 190;
    let arrowY = window.innerHeight - 255;

    arrow.style.left = arrowX + "px";
    arrow.style.top = arrowY + "px";

    let dx = mouseX - arrowX;
    let dy = mouseY - arrowY;

    let angle = Math.atan2(dy,dx);

    let degree =
    angle * 180 / Math.PI;

    arrow.style.transform =
    `rotate(${degree}deg)`;

    let speed = 24;

    let velocityX =
    Math.cos(angle)*speed;

    let velocityY =
    Math.sin(angle)*speed;

    let arrowInterval =
    setInterval(function(){

        arrowX += velocityX;
        arrowY += velocityY;

        arrow.style.left =
        arrowX + "px";

        arrow.style.top =
        arrowY + "px";


        // HIT CHECK
        fruits.forEach(function(fruit){

            if(fruit.style.display !== "none"){

                let fruitRect =
                fruit.getBoundingClientRect();

                let arrowRect =
                arrow.getBoundingClientRect();

                if(
                    arrowRect.left < fruitRect.right &&
                    arrowRect.right > fruitRect.left &&
                    arrowRect.top < fruitRect.bottom &&
                    arrowRect.bottom > fruitRect.top
                ){

                    fruit.style.display="none";

                    score++;

                    scoreText.innerHTML=score;

                    arrow.remove();

                    clearInterval(
                    arrowInterval
                    );

                    if(score===15){

                        message.innerHTML=
                        "LEVEL COMPLETED!";

                        message.style.display=
                        "block";

                    }

                }

            }

        });


        // ARROW OUTSIDE SCREEN
        if(
            arrowX>window.innerWidth ||
            arrowY>window.innerHeight ||
            arrowX<0 ||
            arrowY<0
        ){

            arrow.remove();

            clearInterval(
            arrowInterval
            );

        }

    },20);


    // CHECK WHEN ALL 5 ARROWS FINISH
    if(arrows===0 && score<15){

        setTimeout(()=>{

            lives--;

            updateArcheryLives();

            if(lives<=0){

                message.innerHTML=
                "GAME OVER";

                message.style.display=
                "block";

            }
            else{

                // NEW ROUND
                arrows=5;
                arrowsText.innerHTML=arrows;

            }

        },1000);

    }

}

// Global Bootstrap Engine Start
window.onload = function() {
    restartGame();
};

document.getElementById("answer-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        checkAnswer();
    }
});

function updateArcheryLives(){

let box=
document.getElementById(
"archery-hearts"
);

box.innerHTML="";

for(let i=0;i<3;i++){

if(i<lives){
box.innerHTML+="❤️";
}
else{
box.innerHTML+="🖤";
}

}

}