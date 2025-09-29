const QUOTES = [
    "The quick brown fox jumps over the lazy dog.",
    "Technology is best when it brings people together.",
    "The only way to do great work is to love what you do.",
    "Innovation distinguishes between a leader and a follower.",
    "Stay hungry, stay foolish.",
    "Your time is limited, don't waste it living someone else's life.",
    "The future belongs to those who believe in the beauty of their dreams."
];

const quoteDisplayElement = document.getElementById('quote-display');
const quoteInputElement = document.getElementById('quote-input');
const timerElement = document.getElementById('timer');
const wpmElement = document.getElementById('wpm');
const accuracyElement = document.getElementById('accuracy');
const restartButton = document.getElementById('restart-btn');

let timer;
let startTime;
let errors = 0;

function getRandomQuote() {
    return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

async function renderNewQuote() {
    const quote = getRandomQuote();
    quoteDisplayElement.innerHTML = '';
    quote.split('').forEach(character => {
        const characterSpan = document.createElement('span');
        characterSpan.innerText = character;
        quoteDisplayElement.appendChild(characterSpan);
    });
    quoteInputElement.value = null;
}

function startTimer() {
    timerElement.innerText = '0s';
    startTime = new Date();
    timer = setInterval(() => {
        const elapsedTime = Math.floor((new Date() - startTime) / 1000);
        timerElement.innerText = `${elapsedTime}s`;
        updateMetrics();
    }, 1000);
}

function updateMetrics() {
    const quoteChars = quoteDisplayElement.querySelectorAll('span');
    const inputChars = quoteInputElement.value.split('');
    const correctChars = Array.from(quoteChars).filter((charSpan, index) => {
        return charSpan.innerText === inputChars[index];
    }).length;

    const elapsedTimeInMinutes = (new Date() - startTime) / 1000 / 60;
    const wpm = elapsedTimeInMinutes > 0 ? Math.round((correctChars / 5) / elapsedTimeInMinutes) : 0;
    wpmElement.innerText = wpm;

    const accuracy = inputChars.length > 0 ? Math.round((correctChars / inputChars.length) * 100) : 100;
    accuracyElement.innerText = `${accuracy}%`;
}

quoteInputElement.addEventListener('input', () => {
    if (!startTime) startTimer();

    const quoteChars = quoteDisplayElement.querySelectorAll('span');
    const inputChars = quoteInputElement.value.split('');

    errors = 0;
    quoteChars.forEach((characterSpan, index) => {
        const character = inputChars[index];
        if (character == null) {
            characterSpan.classList.remove('correct', 'incorrect');
        } else if (character === characterSpan.innerText) {
            characterSpan.classList.add('correct');
            characterSpan.classList.remove('incorrect');
        } else {
            characterSpan.classList.remove('correct');
            characterSpan.classList.add('incorrect');
            errors++;
        }
    });

    updateMetrics();

    if (inputChars.length === quoteChars.length && errors === 0) {
        clearInterval(timer);
        alert(`Congratulations! You finished in ${timerElement.innerText} with a WPM of ${wpmElement.innerText}.`);
    }
});

restartButton.addEventListener('click', () => {
    clearInterval(timer);
    startTime = null;
    errors = 0;
    wpmElement.innerText = '0';
    accuracyElement.innerText = '100%';
    timerElement.innerText = '0s';
    renderNewQuote();
});

renderNewQuote();