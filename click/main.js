let count = 0;
let highScore = localStorage.getItem('highScore') || 0;
let time = 30; // 30 segundos
let timerInterval;

const button = document.getElementById('clickButton');
const display = document.getElementById('clickCount');
const highScoreDisplay = document.getElementById('highScore');
const timerDisplay = document.getElementById('timer');
const restartBtn = document.getElementById('restart');
const clickSound = document.getElementById('clickSound');

highScoreDisplay.textContent = highScore;

// Contador de cliques
button.addEventListener('click', () => {
    count++;
    display.textContent = count;

    // Som
    clickSound.currentTime = 0;
    clickSound.play();

    // Atualiza high score
    if(count > highScore){
        highScore = count;
        highScoreDisplay.textContent = highScore;
        localStorage.setItem('highScore', highScore);
    }

    // Efeito de aumento temporário
    button.style.transform = 'scale(1.2)';
    setTimeout(() => button.style.transform = 'scale(1)', 100);
});

// Timer regressivo
function startTimer(){
    timerInterval = setInterval(() => {
        time--;
        timerDisplay.textContent = time;
        if(time <= 0){
            clearInterval(timerInterval);
            alert('Tempo esgotado! Sua pontuação: ' + count);
        }
    }, 1000);
}

// Reiniciar
restartBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    count = 0;
    display.textContent = count;
    time = 30;
    timerDisplay.textContent = time;
    startTimer();
});

// Inicia timer automaticamente
startTimer();
