// ====================== LESSONS JS ======================

// ====================== 1. Проверка номера (Кыргызстан +996) ======================
const phoneInputKg = document.querySelector('#phone_input_kg');
const phoneButtonKg = document.querySelector('#phone_button_kg');
const phoneResultKg = document.querySelector('#phone_result_kg');

const regExpKg = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/;

phoneButtonKg.addEventListener('click', () => {
    if (regExpKg.test(phoneInputKg.value)) {
        phoneResultKg.innerHTML = 'Номер корректный (Кыргызстан)';
        phoneResultKg.style.color = '#28a745';
    } else {
        phoneResultKg.innerHTML = 'Неверный формат (+996 XXX XX-XX-XX)';
        phoneResultKg.style.color = '#dc3545';
    }
});

// ====================== 2. Проверка номера (Россия +7) ======================
const phoneInputRu = document.querySelector('#phone_input_ru');
const phoneButtonRu = document.querySelector('#phone_button_ru');
const phoneResultRu = document.querySelector('#phone_result_ru');

const regExpRu = /^\+7 [0-9]{3} [0-9]{3}-[0-9]{2}-[0-9]{2}$/;

phoneButtonRu.addEventListener('click', () => {
    if (regExpRu.test(phoneInputRu.value)) {
        phoneResultRu.innerHTML = 'Номер корректный (Россия)';
        phoneResultRu.style.color = '#28a745';
    } else {
        phoneResultRu.innerHTML = 'Неверный формат (+7 XXX XXX-XX-XX)';
        phoneResultRu.style.color = '#dc3545';
    }
});

// ====================== 3. TAB SLIDER ======================
const tabsContentCards = document.querySelectorAll('.tab-content');
const tabsItems = document.querySelectorAll('.tab-item');
const tabsItemsParent = document.querySelector('.tab-items');

let currentIndex = 0;
let intervalId = null;

const hideTabsContent = () => {
    tabsContentCards.forEach(card => card.classList.remove('active'));
    tabsItems.forEach(item => item.classList.remove('active'));
};

const showTabsContent = (index = 0) => {
    tabsContentCards[index].classList.add('active');
    tabsItems[index].classList.add('active');
};

hideTabsContent();
showTabsContent(currentIndex);

// Автослайдер
const startAutoSlider = () => {
    intervalId = setInterval(() => {
        currentIndex = (currentIndex + 1) % tabsItems.length;
        hideTabsContent();
        showTabsContent(currentIndex);
    }, 3000);
};

startAutoSlider();

// Клик по табу
tabsItemsParent.addEventListener('click', (e) => {
    if (e.target.classList.contains('tab-item')) {
        clearInterval(intervalId);
        tabsItems.forEach((item, index) => {
            if (e.target === item) {
                currentIndex = index;
                hideTabsContent();
                showTabsContent(currentIndex);
                startAutoSlider();
            }
        });
    }
});

// ====================== 4. КОНВЕРТЕР ВАЛЮТ ======================
const somInput = document.querySelector('#som');
const usdInput = document.querySelector('#usd');
const eurInput = document.querySelector('#eur');

const converter = (element, target1, target2, currentType) => {
    element.addEventListener('input', async () => {
        try {
            const response = await fetch('../data/converter.json');
            if (!response.ok) throw new Error('Не удалось загрузить курсы');

            const data = await response.json();
            const value = parseFloat(element.value) || 0;

            if (value === 0) {
                target1.value = '';
                target2.value = '';
                return;
            }

            switch(currentType) {
                case 'som':
                    target1.value = (value / data.usd).toFixed(2);
                    target2.value = (value / data.eur).toFixed(2);
                    break;
                case 'usd':
                    target1.value = (value * data.usd).toFixed(2);
                    target2.value = ((value * data.usd) / data.eur).toFixed(2);
                    break;
                case 'eur':
                    target1.value = (value * data.eur).toFixed(2);
                    target2.value = ((value * data.eur) / data.usd).toFixed(2);
                    break;
            }
        } catch (error) {
            console.error('Ошибка конвертера:', error);
            target1.value = 'Ошибка';
            target2.value = 'Ошибка';
        }
    });
};

converter(somInput, usdInput, eurInput, 'som');
converter(usdInput, somInput, eurInput, 'usd');
converter(eurInput, somInput, usdInput, 'eur');

// ====================== 5. CARD SWITCHER ======================
const cardDisplay = document.querySelector('#card-display');
const btnPrev = document.querySelector('#btn-prev');
const btnNext = document.querySelector('#btn-next');

let count = 1;
const totalCards = 200;

async function getCardData(cardNumber) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${cardNumber}`);
        if (!response.ok) throw new Error('Сервер не отвечает');
        return await response.json();
    } catch (error) {
        console.error('Ошибка загрузки карточки:', error);
        return { title: 'Ошибка загрузки', completed: false, id: cardNumber };
    }
}

async function updateCard(cardNumber) {
    const data = await getCardData(cardNumber);
    cardDisplay.innerHTML = `
        <p>${data.title}</p>
        <p style="color: ${data.completed ? '#28a745' : '#ffc107'}">
            ${data.completed ? 'Выполнено' : 'Не выполнено'}
            <span style="color: var(--orange); font-weight: bold;">#${data.id}</span>
        </p>
    `;
}

updateCard(count);

btnNext.addEventListener('click', () => {
    count = count >= totalCards ? 1 : count + 1;
    updateCard(count);
});

btnPrev.addEventListener('click', () => {
    count = count <= 1 ? totalCards : count - 1;
    updateCard(count);
});

// ====================== 6. ПОГОДА ======================
const cityInput = document.querySelector('.cityName');
const cityName = document.querySelector('.city');
const cityTemp = document.querySelector('.temp');

const API_KEY = 'e417df62e04d3b1b111abeab19cea714'; // Можно заменить на свой

cityInput.addEventListener('change', async () => {
    const city = cityInput.value.trim();
    if (!city) {
        cityName.textContent = 'Введите город';
        cityTemp.textContent = '—';
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ru`
        );

        if (!response.ok) throw new Error('Город не найден');

        const data = await response.json();
        cityName.textContent = data.name + ', ' + data.sys.country;
        cityTemp.textContent = Math.round(data.main.temp) + '°C';
        
        // Добавим иконку погоды
        const icon = data.weather[0].icon;
        cityTemp.innerHTML = `${Math.round(data.main.temp)}°C <img src="https://openweathermap.org/img/wn/${icon}@2x.png" style="vertical-align: middle; width: 50px;">`;
        
    } catch (error) {
        cityName.textContent = 'Город не найден';
        cityTemp.textContent = 'Попробуйте ещё раз';
        console.error(error);
    }
});

