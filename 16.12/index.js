
const quoteEl = document.getElementById('quote');
        const newQuoteBtn = document.getElementById('newQuote');
        const toggleAutoBtn = document.getElementById('toggleAuto');

        const quotes = [
            "Війна ніколи не закінчується — вона просто змінює форму.",
            "Справжній ворог — це не той, хто стріляє, а той, хто керує грою.",
            "Ти можеш знищити зброю, але не ідею.",
            "Свобода — це тягар, який не кожен здатен нести.",
            "Люди створюють машини, а потім стають їх рабами.",
            "Тиша на полі бою гучніша за будь-який вибух.",
            "Коли ти дивишся на ворога, він теж дивиться на тебе.",
            "Правда — найнебезпечніша зброя у світі.",
            "Ми всі солдати, навіть якщо не носимо форму.",
            "Виживання — це мистецтво, а не інстинкт."
        ];

        let currentIndex = 0;
        let autoRotate = false;
        let intervalId = null;

        function showQuote(index) {
            quoteEl.style.opacity = 0;
            setTimeout(() => {
                quoteEl.textContent = quotes[index];
                quoteEl.style.opacity = 1;
            }, 300);
        }

        function nextQuote() {
            currentIndex = (currentIndex + 1) % quotes.length;
            showQuote(currentIndex);
        }

        newQuoteBtn.addEventListener('click', nextQuote);

        toggleAutoBtn.addEventListener('click', () => {
            autoRotate = !autoRotate;
            if (autoRotate) {
                toggleAutoBtn.textContent = "Авто: Увімкнено";
                intervalId = setInterval(nextQuote, 5000);
            } else {
                toggleAutoBtn.textContent = "Авто: Вимкнено";
                clearInterval(intervalId);
            }
        });

        showQuote(currentIndex);
