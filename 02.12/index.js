
//1
const form = document.getElementById('form');
const info = document.getElementById('info');
const savedData = JSON.parse(localStorage.getItem('userData'));
if (savedData) {
    info.textContent = `${savedData.name} ${savedData.surname}, ${savedData.age} років, ${savedData.city}`;
}
form.addEventListener('submit', e => {
    e.preventDefault();
    const userData = {
        name: document.getElementById('name').value,
        surname: document.getElementById('surname').value,
        age: document.getElementById('age').value,
        city: document.getElementById('city').value
    };
    localStorage.setItem('userData', JSON.stringify(userData));
    info.textContent = `${userData.name} ${userData.surname}, ${userData.age} років, ${userData.city}`;
});

//2
const btn = document.getElementById('clickBtn');
const countEl = document.getElementById('count');
let count = localStorage.getItem('clickCount') ? parseInt(localStorage.getItem('clickCount')) : 0;
countEl.textContent = count;
btn.addEventListener('click', () => {
    count++;
    localStorage.setItem('clickCount', count);
    countEl.textContent = count;
});

//3
const input = document.getElementById('product');
const addBtn = document.getElementById('addProduct');
const cartEl = document.getElementById('cart');
let cart = JSON.parse(localStorage.getItem('cart')) || [];
renderCart();
addBtn.addEventListener('click', () => {
    if (input.value.trim()) {
        cart.push(input.value);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        input.value = '';
    }
});
function renderCart() {
    cartEl.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        cartEl.appendChild(li);
    });
}

//4
const text = document.getElementById('text');
const fontSize = document.getElementById('fontSize');
const fontFamily = document.getElementById('fontFamily');
const lineHeight = document.getElementById('lineHeight');
const savedSettings = JSON.parse(localStorage.getItem('fontSettings'));
if (savedSettings) applySettings(savedSettings);
[fontSize, fontFamily, lineHeight].forEach(select => {
    select.addEventListener('change', () => {
        const settings = {
            size: fontSize.value,
            family: fontFamily.value,
            height: lineHeight.value
        };
        localStorage.setItem('fontSettings', JSON.stringify(settings));
        applySettings(settings);
    });
});
function applySettings(settings) {
    text.style.fontSize = settings.size;
    text.style.fontFamily = settings.family;
    text.style.lineHeight = settings.height;
}

//5
const level = document.getElementById('level');
const guessInput = document.getElementById('guess');
const checkBtn = document.getElementById('check');
const resetBtn = document.getElementById('resetRecord');
const message = document.getElementById('message');
const recordEl = document.getElementById('record');
let max = parseInt(level.value);
let secret = Math.floor(Math.random() * max) + 1;
let attempts = 0;
let record = localStorage.getItem('record') ? parseInt(localStorage.getItem('record')) : Infinity;
recordEl.textContent = record === Infinity ? '-' : record;
level.addEventListener('change', () => {
    max = parseInt(level.value);
    secret = Math.floor(Math.random() * max) + 1;
    attempts = 0;
    message.textContent = '';
});
checkBtn.addEventListener('click', () => {
    const guess = parseInt(guessInput.value);
    attempts++;
    if (guess === secret) {
        message.textContent = `Вірно! Спроб: ${attempts}`;
        if (attempts < record) {
            record = attempts;
            localStorage.setItem('record', record);
            recordEl.textContent = record;
        }
        secret = Math.floor(Math.random() * max) + 1;
        attempts = 0;
    } else {
        message.textContent = guess < secret ? 'Більше!' : 'Менше!';
    }
});
resetBtn.addEventListener('click', () => {
    localStorage.removeItem('record');
    record = Infinity;
    recordEl.textContent = '-';
});
