// ====================== HOME WORKS JS ======================

// HW 1: Gmail Checker (остаётся как было, только id правильные)
const gmailInput = document.getElementById('gmail_input');
const gmailButton = document.getElementById('gmail_button');
const gmailResult = document.getElementById('gmail_result');

const gmailRegExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

gmailButton.addEventListener('click', () => {
    const value = gmailInput.value.trim();
    if (gmailRegExp.test(value)) {
        gmailResult.textContent = 'Почта верна';
        gmailResult.style.color = '#28a745';
    } else {
        gmailResult.textContent = 'Почта не верна';
        gmailResult.style.color = '#dc3545';
    }
});

// ====================== HW 1.1: Конвертер валют (вместо ИИН) ======================
const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const convertBtn = document.getElementById('convert-btn');
const convertResult = document.getElementById('convert-result');

// Простые курсы (можно обновлять)
const rates = {
    USD: { KZT: 485, EUR: 0.92, RUB: 96 },
    EUR: { KZT: 525, USD: 1.09, RUB: 104 },
    KZT: { USD: 0.00206, EUR: 0.0019, RUB: 0.198 },
    RUB: { KZT: 5.05, USD: 0.0104, EUR: 0.0096 }
};

convertBtn.addEventListener('click', () => {
    const amount = parseFloat(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (isNaN(amount) || amount <= 0) {
        convertResult.textContent = 'Введите корректную сумму!';
        convertResult.style.color = '#dc3545';
        return;
    }

    let result;
    if (from === to) {
        result = amount.toFixed(2);
    } else {
        result = (amount * rates[from][to]).toFixed(2);
    }

    convertResult.textContent = `${amount} ${from} = ${result} ${to}`;
    convertResult.style.color = '#28a745';
});

// ====================== HW 2: Шарик движется по кругу (вместо квадрата) ======================
const movingBall = document.getElementById('moving-ball');
const startMovingBtn = document.getElementById('start-moving');
const stopMovingBtn = document.getElementById('stop-moving');

let angle = 0;
let animationId = null;
const radius = 130; // радиус орбиты

function moveBall() {
    angle += 2;
    if (angle >= 360) angle = 0;

    const x = radius * Math.cos(angle * Math.PI / 180);
    const y = radius * Math.sin(angle * Math.PI / 180);

    movingBall.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    animationId = requestAnimationFrame(moveBall);
}

startMovingBtn.addEventListener('click', () => {
    if (!animationId) {
        moveBall();
    }
});

stopMovingBtn.addEventListener('click', () => {
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
});

// ====================== HW 3: Секундомер (твоя старая логика — сохранена полностью) ======================
let milliseconds = 0;
let intervalId;
let running = false;

function updateTimer() {
    milliseconds++;
    
    const minutes = Math.floor(milliseconds / 6000);
    const seconds = Math.floor((milliseconds % 6000) / 100);
    const tenths = milliseconds % 100;
    
    document.getElementById('minutesS').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('secondsS').innerText = seconds.toString().padStart(2, '0');
    document.getElementById('ml-secondsS').innerText = tenths.toString().padStart(2, '0');
}

function resetTimer() {
    milliseconds = 0;
    document.getElementById('minutesS').innerText = '00';
    document.getElementById('secondsS').innerText = '00';
    document.getElementById('ml-secondsS').innerText = '00';
    
    if (running) {
        clearInterval(intervalId);
        running = false;
    }
}

document.getElementById('start').addEventListener('click', function() {
    if (!running) {
        intervalId = setInterval(updateTimer, 10);
        running = true;
    }
});

document.getElementById('stop').addEventListener('click', function() {
    if (running) {
        clearInterval(intervalId);
        running = false;
    }
});

document.getElementById('reset').addEventListener('click', resetTimer);