// Курс валют (имитация реальных данных)
const exchangeRates = {
    USD: { buy: 91.20, sell: 91.80, change: 0.5 },
    EUR: { buy: 98.90, sell: 99.50, change: -0.3 },
    CNY: { buy: 12.50, sell: 12.70, change: 0.1 }
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeCalculators();
    initializeCurrencyConverter();
    updateCurrencyRates();
    initializeSmoothScroll();
    animateOnScroll();
});

// Табы калькуляторов
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const calculatorPanels = document.querySelectorAll('.calculator-panel');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Удаляем активный класс у всех кнопок и панелей
            tabButtons.forEach(btn => btn.classList.remove('active'));
            calculatorPanels.forEach(panel => panel.classList.remove('active'));
            
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            // Показываем соответствующую панель
            const targetPanel = document.getElementById(targetTab + '-calculator');
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

// Калькуляторы
function initializeCalculators() {
    // Кредитный калькулятор
    const creditCalculateBtn = document.querySelector('#credit-calculator .calculate-btn');
    if (creditCalculateBtn) {
        creditCalculateBtn.addEventListener('click', calculateCredit);
    }
    
    // Вкладный калькулятор
    const depositCalculateBtn = document.querySelector('#deposit-calculator .calculate-btn');
    if (depositCalculateBtn) {
        depositCalculateBtn.addEventListener('click', calculateDeposit);
    }
    
    // Автоматический расчет при изменении полей
    const creditInputs = document.querySelectorAll('#credit-calculator input');
    creditInputs.forEach(input => {
        input.addEventListener('input', calculateCredit);
    });
    
    const depositInputs = document.querySelectorAll('#deposit-calculator input');
    depositInputs.forEach(input => {
        input.addEventListener('input', calculateDeposit);
    });
}

// Расчет кредита
function calculateCredit() {
    const amount = parseFloat(document.getElementById('loan-amount').value) || 0;
    const term = parseInt(document.getElementById('loan-term').value) || 0;
    const rate = parseFloat(document.getElementById('loan-rate').value) || 0;
    
    if (amount <= 0 || term <= 0 || rate <= 0) {
        return;
    }
    
    const monthlyRate = rate / 100 / 12;
    const monthlyPayment = amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
    const totalPayment = monthlyPayment * term;
    const overpayment = totalPayment - amount;
    
    document.getElementById('monthly-payment').textContent = formatCurrency(monthlyPayment);
    document.getElementById('total-overpayment').textContent = formatCurrency(overpayment);
    document.getElementById('total-payment').textContent = formatCurrency(totalPayment);
}

// Расчет вклада
function calculateDeposit() {
    const amount = parseFloat(document.getElementById('deposit-amount').value) || 0;
    const term = parseInt(document.getElementById('deposit-term').value) || 0;
    const rate = parseFloat(document.getElementById('deposit-rate').value) || 0;
    
    if (amount <= 0 || term <= 0 || rate <= 0) {
        return;
    }
    
    const monthlyRate = rate / 100 / 12;
    const totalAmount = amount * Math.pow(1 + monthlyRate, term);
    const income = totalAmount - amount;
    
    document.getElementById('deposit-income').textContent = formatCurrency(income);
    document.getElementById('deposit-total').textContent = formatCurrency(totalAmount);
}

// Конвертер валют
function initializeCurrencyConverter() {
    const convertBtn = document.querySelector('#converter-calculator .calculate-btn');
    if (convertBtn) {
        convertBtn.addEventListener('click', convertCurrency);
    }
    
    const fromAmount = document.getElementById('from-amount');
    if (fromAmount) {
        fromAmount.addEventListener('input', convertCurrency);
    }
    
    const fromCurrency = document.getElementById('from-currency');
    const toCurrency = document.getElementById('to-currency');
    if (fromCurrency && toCurrency) {
        fromCurrency.addEventListener('change', convertCurrency);
        toCurrency.addEventListener('change', convertCurrency);
    }
}

// Конвертация валют
function convertCurrency() {
    const fromAmount = parseFloat(document.getElementById('from-amount').value) || 0;
    const fromCurrency = document.getElementById('from-currency').value;
    const toCurrency = document.getElementById('to-currency').value;
    
    if (fromAmount <= 0) {
        document.getElementById('to-amount').value = '';
        return;
    }
    
    let result;
    
    if (fromCurrency === 'RUB') {
        // Из рублей в другую валюту
        if (toCurrency === 'USD') {
            result = fromAmount / exchangeRates.USD.sell;
        } else if (toCurrency === 'EUR') {
            result = fromAmount / exchangeRates.EUR.sell;
        } else if (toCurrency === 'CNY') {
            result = fromAmount / exchangeRates.CNY.sell;
        }
    } else if (toCurrency === 'RUB') {
        // Из другой валюты в рубли
        if (fromCurrency === 'USD') {
            result = fromAmount * exchangeRates.USD.buy;
        } else if (fromCurrency === 'EUR') {
            result = fromAmount * exchangeRates.EUR.buy;
        } else if (fromCurrency === 'CNY') {
            result = fromAmount * exchangeRates.CNY.buy;
        }
    } else {
        // Конвертация между иностраными валютами через рубли
        let rubAmount;
        if (fromCurrency === 'USD') {
            rubAmount = fromAmount * exchangeRates.USD.buy;
        } else if (fromCurrency === 'EUR') {
            rubAmount = fromAmount * exchangeRates.EUR.buy;
        } else if (fromCurrency === 'CNY') {
            rubAmount = fromAmount * exchangeRates.CNY.buy;
        }
        
        if (toCurrency === 'USD') {
            result = rubAmount / exchangeRates.USD.sell;
        } else if (toCurrency === 'EUR') {
            result = rubAmount / exchangeRates.EUR.sell;
        } else if (toCurrency === 'CNY') {
            result = rubAmount / exchangeRates.CNY.sell;
        }
    }
    
    document.getElementById('to-amount').value = result ? result.toFixed(2) : '';
}

// Переключение валют в конвертере
function swapCurrencies() {
    const fromCurrency = document.getElementById('from-currency');
    const toCurrency = document.getElementById('to-currency');
    const fromAmount = document.getElementById('from-amount');
    const toAmount = document.getElementById('to-amount');
    
    // Меняем валюты
    const tempCurrency = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = tempCurrency;
    
    // Меняем суммы
    const tempAmount = fromAmount.value;
    fromAmount.value = toAmount.value;
    toAmount.value = tempAmount;
    
    // Пересчитываем
    convertCurrency();
}

// Обновление курсов валют
function updateCurrencyRates() {
    // Имитация обновления курсов
    setInterval(() => {
        // Небольшие случайные изменения курсов
        Object.keys(exchangeRates).forEach(currency => {
            const changePercent = (Math.random() - 0.5) * 0.2; // -0.1% до +0.1%
            exchangeRates[currency].change = changePercent;
            
            // Обновляем отображение на главной странице
            const rateElement = document.getElementById(currency.toLowerCase() + '-rate');
            if (rateElement) {
                const currentRate = parseFloat(rateElement.textContent);
                const newRate = currentRate * (1 + changePercent / 100);
                rateElement.textContent = newRate.toFixed(2);
                
                // Обновляем индикатор изменения
                const changeElement = rateElement.nextElementSibling;
                if (changeElement) {
                    changeElement.textContent = (changePercent >= 0 ? '+' : '') + changePercent.toFixed(1) + '%';
                    changeElement.className = 'change ' + (changePercent >= 0 ? 'positive' : 'negative');
                }
            }
        });
    }, 30000); // Обновляем каждые 30 секунд
}

// Плавная прокрутка
function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Учитываем высоту шапки
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Анимация при прокрутке
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдаем за карточками новостей и инструментов
    const animatedElements = document.querySelectorAll('.news-card, .tool-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(element);
    });
}

// Форматирование валюты
function formatCurrency(amount) {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Поисковая функциональность
const searchBox = document.querySelector('.search-box input');
const searchButton = document.querySelector('.search-box button');

if (searchButton && searchBox) {
    searchButton.addEventListener('click', performSearch);
    searchBox.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const query = searchBox.value.trim();
    if (query) {
        // Имитация поиска
        alert(`Поиск по запросу: "${query}"\n\nВ реальном приложении здесь будут результаты поиска.`);
        searchBox.value = '';
    }
}

// Кнопки быстрого доступа
const quickToolButtons = document.querySelectorAll('.tool-btn');
quickToolButtons.forEach(button => {
    button.addEventListener('click', function() {
        const toolName = this.parentElement.querySelector('h3').textContent;
        
        // Определяем, какой калькулятор открыть
        let targetTab = '';
        if (toolName.includes('Кредитный')) {
            targetTab = 'credit';
        } else if (toolName.includes('Вкладный')) {
            targetTab = 'deposit';
        } else if (toolName.includes('Инвестиционный')) {
            targetTab = 'deposit'; // Временно используем вкладный калькулятор
        } else if (toolName.includes('Конвертер')) {
            targetTab = 'converter';
        }
        
        if (targetTab) {
            // Переключаем на нужную вкладку
            const tabButton = document.querySelector(`[data-tab="${targetTab}"]`);
            if (tabButton) {
                tabButton.click();
                
                // Прокручиваем к калькуляторам
                const calculatorsSection = document.getElementById('calculators');
                if (calculatorsSection) {
                    calculatorsSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    });
});

// Кнопки графиков курсов
const chartButtons = document.querySelectorAll('.chart-btn');
chartButtons.forEach(button => {
    button.addEventListener('click', function() {
        const row = this.closest('tr');
        const currencyName = row.querySelector('.currency-name span:last-child').textContent;
        
        // Имитация открытия графика
        alert(`График курса ${currencyName}\n\nВ реальном приложении здесь будет открыт интерактивный график изменения курса.`);
    });
});

// Обработка кнопок в hero секции
const heroButtons = document.querySelectorAll('.hero-buttons button');
heroButtons.forEach(button => {
    button.addEventListener('click', function() {
        if (this.classList.contains('btn-primary')) {
            // Перейти к калькуляторам
            const calculatorsSection = document.getElementById('calculators');
            if (calculatorsSection) {
                calculatorsSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else if (this.classList.contains('btn-secondary')) {
            // Перейти к новостям
            const newsSection = document.getElementById('news');
            if (newsSection) {
                newsSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Добавляем интерактивность таблице курсов
const currencyRows = document.querySelectorAll('.currency-table tbody tr');
currencyRows.forEach(row => {
    row.addEventListener('click', function(e) {
        if (!e.target.classList.contains('chart-btn')) {
            // При клике на строку (кроме кнопки графика) можно добавить дополнительную информацию
            this.style.backgroundColor = this.style.backgroundColor === 'rgb(248, 249, 250)' ? '' : '#f8f9fa';
        }
    });
});

// Инициализация тултипов (если понадобятся в будущем)
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            
            this.tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this.tooltip) {
                this.tooltip.remove();
                this.tooltip = null;
            }
        });
    });
}

// Логирование для отладки
console.log('Деньги Онлайн - сайт успешно загружен');
console.log('Курсы валют:', exchangeRates);