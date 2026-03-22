let score = 0;
let timeLeft = 10; // čas v sekundah
let timerInterval;

const square = document.getElementById('square');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');

function moveSquare() {
    const gameArea = document.getElementById('gameArea');
    const maxX = gameArea.clientWidth - square.offsetWidth;
    const maxY = gameArea.clientHeight - square.offsetHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    square.style.left = randomX + "px";
    square.style.top = randomY + "px";
}

// Funkcija za začetek timerja
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("Konec igre! Tvoje točke: " + score);
            square.style.pointerEvents = "none"; // kvadrat ne more več klikati
        }
    }, 1000);
}

// Začni timer ob prvem kliku na kvadrat
let timerStarted = false;
square.addEventListener('click', () => {
    if (!timerStarted) {
        startTimer();
        timerStarted = true;
    }
    score++;
    scoreDisplay.textContent = score;
    moveSquare();
});

// Začetni položaj kvadrata
moveSquare();