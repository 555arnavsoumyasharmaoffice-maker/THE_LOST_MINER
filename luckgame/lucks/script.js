/* =========================
script.js
========================= */

let selectedChest = null;

let lives = 3;

/* TOTAL TIME TAKEN */
let timer = 0;

/* GAME STATE */
let gameEnded = false;

const result =
  document.getElementById("result");

const timerText =
  document.getElementById("timerText");

/* ================= SELECT CHEST ================= */

function selectChest(number){

  /* Stop selecting after game win */
  if(gameEnded) return;

  selectedChest = number;

  document
    .querySelectorAll('.chest')
    .forEach(chest=>{

      chest.classList.remove('selected');
    });

  document
    .getElementById(`chest${number}`)
    .classList.add('selected');
}

/* ================= SUBMIT ================= */

function submitChoice(){

  /* Stop clicking after win/game over */
  if(gameEnded) return;

  if(selectedChest === null){

    alert("Select a chest first!");
    return;
  }

  const winningChest =
    Math.floor(Math.random() * 3) + 1;

  /* ================= WIN ================= */

  if(selectedChest === winningChest){

    showResult("YOU WON!", "#ffd54f");

    gameEnded = true;

    clearInterval(gameTimer);

    /* Lock all chests */
    document
      .querySelectorAll('.chest')
      .forEach(chest=>{

        chest.style.pointerEvents = "none";
      });

    return;
  }

  /* ================= WRONG ================= */

  showResult("WRONG CHEST! +15 SEC", "#ff4d4d");

  /* ADD 15 SECOND PENALTY */
  timer += 15;

  updateTimer();

  loseLife();

  /* Remove selection after wrong guess */
  document
    .querySelectorAll('.chest')
    .forEach(chest=>{

      chest.classList.remove('selected');
    });

  selectedChest = null;
}

/* ================= RESULT ================= */

function showResult(text,color){

  result.innerText = text;

  result.style.color = color;

  result.classList.add("show");

  setTimeout(()=>{

    result.classList.remove("show");

  },2500);
}

/* ================= LOSE LIFE ================= */

function loseLife(){

  if(lives <= 0) return;

  document
    .getElementById(`heart${lives}`)
    .style.opacity = "0.15";

  lives--;

  /* GAME OVER */

  if(lives === 0){

    showResult("GAME OVER", "#ff9100");

    gameEnded = true;

    clearInterval(gameTimer);

    /* Disable chests */
    document
      .querySelectorAll('.chest')
      .forEach(chest=>{

        chest.style.pointerEvents = "none";
      });
  }
}

/* ================= TIMER ================= */

function updateTimer(){

  let minutes =
    Math.floor(timer / 60);

  let seconds =
    timer % 60;

  minutes =
    String(minutes).padStart(2,'0');

  seconds =
    String(seconds).padStart(2,'0');

  timerText.innerText =
    `${minutes}:${seconds}`;
}

/* Initial display */

updateTimer();

/* Stopwatch Timer */

const gameTimer = setInterval(()=>{

  if(gameEnded) return;

  timer++;

  updateTimer();

},1000);