let score = 0;
let bestScore = 0;
let lives = 3;
let timer = 60;
let streak = 0;
let currentNumber = 0;
let gameActive = false;
let timerInterval;

function initGame() {
    // RESET VARIABLES
    score = 0;
    lives = 3;
    timer = 60;
    streak = 0;
    gameActive = true;

    // CLEAR OLD TIMERS
    clearInterval(timerInterval);

    // RESET 
    document.body.style.backgroundColor = "#ffefda";
    document.body.style.color = "#3e2723";
    document.getElementById('timer-display').style.color = "#3e2723";
    document.getElementById('game-over-screen').style.display = "none";
    
    updateUI();
    generateNumber();
    startTimer();
}

function startTimer() {
    timerInterval = setInterval(() => {
        if (gameActive) {
            timer--;
            document.getElementById('timer-display').innerText = timer;
            
            // DARK MODE EXTRA SHOT
            if (timer <= 10) {
                document.body.style.backgroundColor = "#2b1b17";
                document.body.style.color = "#ac8654";
                document.getElementById('timer-display').style.color = "#ff4d4d";
                
            }

            if (timer <= 0) endGame();
        }
    }, 1000);
}

function generateNumber() {
    currentNumber = Math.floor(Math.random() * 100) + 1;
    document.getElementById('number-display').innerText = currentNumber;
}

function checkGuess(guess) {
    if (!gameActive) return;

    const isEven = currentNumber % 2 === 0;
    const correct = isEven ? 'even' : 'odd';

    if (guess === correct) {
        score++;
        streak++;
        // LIFE RECOVERY SHOT
        if (streak === 3 && lives < 3) {
            lives++;
            streak = 0; 
        }
    } else {
        score--;
        lives--;
        streak = 0;
        // SHAKE EXTRA SHOT
        const area = document.getElementById('game-area');
        area.classList.add('shake');
        setTimeout(() => area.classList.remove('shake'), 300);
    }

    updateUI();
    
    // INSTANT LOSS IF LIVES HIT 0 OR SCORE -5
    if (lives <= 0 || score <= -5) {
        endGame();
    } else {
        generateNumber();
    }
}

function updateUI() {
    document.getElementById('score-display').innerText = score;
    document.getElementById('lives-display').innerText = "☕".repeat(lives);
    if (score > bestScore) {
        bestScore = score;
        document.getElementById('best-score-display').innerText = bestScore;
    }
}

function endGame() {
    gameActive = false;
    clearInterval(timerInterval);

    const screen = document.getElementById('game-over-screen');
    const msg = document.getElementById('end-message');
    
    // WIN/LOSS LOGIC (15 WIN, <10 LOSS)
    if (score >= 15) {
        msg.innerText = "YOU WON! MASTER BARISTA";
        msg.style.color = "#4CAF50";
    } else if (score < 10) {
        msg.innerText = "YOU LOST! BACK TO TRAINING";
        msg.style.color = "#f44336";
    } else {
        msg.innerText = "SHIFT OVER!";
        msg.style.color = "#6f4e37";
    }

    document.getElementById('final-score-text').innerText = "Total Orders: " + score;
    screen.style.display = "flex";
}

// BUTTON CONNECTIONS
document.getElementById('even-btn').onclick = () => checkGuess('even');
document.getElementById('odd-btn').onclick = () => checkGuess('odd');
document.getElementById('replay-btn').onclick = () => initGame();

// LAUNCH
window.onload = initGame;