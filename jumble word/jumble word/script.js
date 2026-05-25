// ==========================
// WORD DATABASE
// ==========================

let words = [

    "DUNGEON",
    "MONSTER",
    "TREASURE",
    "WIZARD",
    "GUARDIAN",
    "SHADOW",
    "INFERNO",
    "DRAGON",
    "CRYSTAL",
    "LABYRINTH"
];


// ==========================
// RANDOM WORD SELECTION
// ==========================

let correctWord =
words[Math.floor(Math.random() * words.length)];


// ==========================
// SHUFFLE FUNCTION
// ==========================

function shuffleWord(word){

    let letters = word.split('');

    for(let i = letters.length - 1; i > 0; i--){

        let j = Math.floor(Math.random() * (i + 1));

        [letters[i], letters[j]] =
        [letters[j], letters[i]];
    }

    return letters;
}


// SHUFFLED LETTERS

let letters = shuffleWord(correctWord);


// ==========================
// PLAYER WORD
// ==========================

let currentWord = "";


// ==========================
// LIVES
// ==========================

let lives = 3;


// ==========================
// TIMER
// ==========================

let seconds = 0;


// ==========================
// HTML ELEMENTS
// ==========================

const wordBoxes =
document.getElementById("word-boxes");

const letterButtons =
document.getElementById("letter-buttons");

const timerElement =
document.getElementById("timer");

const submitBtn =
document.getElementById("submit-btn");


// ==========================
// CREATE EMPTY WORD BOXES
// ==========================

for(let i = 0; i < correctWord.length; i++){

    let box = document.createElement("div");

    box.classList.add("letter-box");

    wordBoxes.appendChild(box);
}


// ==========================
// CREATE LETTER BUTTONS
// ==========================

letters.forEach(letter => {

    let button = document.createElement("button");

    button.innerText = letter;

    button.classList.add("letter-btn");


    button.addEventListener("click", ()=>{

        if(currentWord.length < correctWord.length){

            currentWord += letter;

            updateBoxes();
        }
    });

    letterButtons.appendChild(button);
});


// ==========================
// UPDATE WORD BOXES
// ==========================

function updateBoxes(){

    let boxes =
    document.querySelectorAll(".letter-box");

    for(let i = 0; i < boxes.length; i++){

        boxes[i].innerText =
        currentWord[i] || "";
    }
}


// ==========================
// SUBMIT BUTTON
// ==========================

submitBtn.addEventListener("click", ()=>{

    if(currentWord === correctWord){

        alert("YOU WON!");

    }else{

        lives--;

        removeHeart();

        if(lives <= 0){

            alert("GAME OVER");
        }
    }

    currentWord = "";

    updateBoxes();
});


// ==========================
// REMOVE HEARTS
// ==========================

function removeHeart(){

    if(lives === 2){

        document.getElementById("heart3")
        .style.display = "none";
    }

    if(lives === 1){

        document.getElementById("heart2")
        .style.display = "none";
    }

    if(lives === 0){

        document.getElementById("heart1")
        .style.display = "none";
    }
}


// ==========================
// TIMER SYSTEM
// ==========================

setInterval(()=>{

    seconds++;

    let mins = Math.floor(seconds / 60);

    let secs = seconds % 60;

    timerElement.innerText =

        String(mins).padStart(2,'0')
        + ":" +
        String(secs).padStart(2,'0');

},1000);