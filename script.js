const themeButton = document.getElementById("themeButton");
const languageSelect = document.getElementById("language");
const demoButton = document.getElementById("demoButton");
const demoMessage = document.getElementById("demoMessage");

// 1. Переключение светлой и тёмной темы
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeButton.textContent = "☾";
    } else {
        themeButton.textContent = "☀";
    }
});

// 2. Словарь переводов (EN / RU / HY)
const translations = {
    en: {
        features: "Features",
        about: "About",
        getStarted: "Get Started",
        tag: "THE FUTURE OF AUTOMOTIVE AI",
        heroTitle: "Your Car.<br>Your AI.<br>Your Control.",
        heroText: "Meet your personal AI automotive assistant. Smarter decisions, better maintenance and a better driving experience.",
        explore: "Explore AutoMind AI →",
        learn: "Learn More",
        stat1: "Smart Assistant",
        stat2: "Always Available",
        stat3: "Languages",
        eyebrow: "WHAT WE OFFER",
        featuresTitle: "Everything Your Car Needs",
        featuresText: "One intelligent platform for your automotive life.",
        feature1: "Get help understanding car problems and possible solutions.",
        feature2: "Discover cars that match your budget and preferences.",
        feature3: "Compare vehicles, specifications and performance.",
        feature4: "Keep track of your vehicle's maintenance history.",
        assistantLabel: "YOUR AI COMPANION",
        assistantTitle: "Have a question about your car?",
        assistantText: "Our AI assistant will help you understand your car better.",
        tryButton: "Try Demo →",
        demo: "Welcome to AutoMind AI! Your AI assistant is coming soon."
    },
    ru: {
        features: "Функции",
        about: "О нас",
        getStarted: "Начать",
        tag: "БУДУЩЕЕ АВТОМОБИЛЬНОГО AI",
        heroTitle: "Твой автомобиль.<br>Твой AI.<br>Твой контроль.",
        heroText: "Твой персональный автомобильный AI-помощник. Умные решения, обслуживание и комфорт.",
        explore: "Открыть AutoMind AI →",
        learn: "Подробнее",
        stat1: "Умный помощник",
        stat2: "Всегда доступен",
        stat3: "Языка",
        eyebrow: "НАШИ ВОЗМОЖНОСТИ",
        featuresTitle: "Всё для твоего автомобиля",
        featuresText: "Одна интеллектуальная платформа для автомобилистов.",
        feature1: "Помощь в понимании проблем автомобиля и возможных решений.",
        feature2: "Поиск автомобилей по бюджету и предпочтениям.",
        feature3: "Сравнение автомобилей и характеристик.",
        feature4: "История обслуживания твоего автомобиля.",
        assistantLabel: "ТВОЙ AI-ПОМОЩНИК",
        assistantTitle: "Есть вопрос об автомобиле?",
        assistantText: "Наш AI поможет тебе лучше разобраться в автомобиле.",
        tryButton: "Попробовать →",
        demo: "Добро пожаловать в AutoMind AI! AI-помощник скоро появится."
    },
    hy: {
        features: "Հնարավորություններ",
        about: "Մեր մասին",
        getStarted: "Սկսել",
        tag: "ԱՎՏՈՄՈՏԻՎ AI-Ի ԱՊԱԳԱՆ",
        heroTitle: "Քո մեքենան։<br>Քո AI-ը։<br>Քո վերահսկողությունը։",
        heroText: "Քո անձնական ավտոմոբիլային AI օգնականը։ Խելացի որոշումներ և ավելի լավ սպասարկում։",
        explore: "Բացել AutoMind AI →",
        learn: "Իմանալ ավելին",
        stat1: "Խելացի օգնական",
        stat2: "Միշտ հասանելի",
        stat3: "Լեզու",
        eyebrow: "ՄԵՐ ՀՆԱՐԱՎՈՐՈՒԹՅՈՒՆՆԵՐԸ",
        featuresTitle: "Ամեն ինչ քո մեքենայի համար",
        featuresText: "Մեկ խելացի հարթակ ավտոմեքենաների սեփականատերերի համար։",
        feature1: "Օգնություն մեքենայի խնդիրները հասկանալու և հնարավոր լուծումներ գտնելու համար։",
        feature2: "Մեքենաների որոնում ըստ բյուջեի և նախընտրությունների։",
        feature3: "Մեքենաների և տեխնիկական տվյալների համեմատություն։",
        feature4: "Մեքենայի սպասարկման պատմության պահպանում։",
        assistantLabel: "ՔՈ AI ՕԳՆԱԿԱՆԸ",
        assistantTitle: "Հարց ունե՞ս քո մեքենայի մասին։",
        assistantText: "Մեր AI օգնականը կօգնի քեզ ավելի լավ հասկանալ մեքենադ։",
        tryButton: "Փորձել →",
        demo: "Բարի գալուստ AutoMind AI։ AI օգնականը շուտով հասանելի կլինի։"
    }
};

// 3. Функция смены языка
function changeLanguage(language) {
    const selectedTranslations = translations[language];

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
        const key = element.dataset.i18n;

        if (selectedTranslations[key]) {
            element.innerHTML = selectedTranslations[key];
        }
    });

    document.documentElement.lang = language;
    demoMessage.textContent = "";
}

languageSelect.addEventListener("change", function () {
    changeLanguage(languageSelect.value);
});

// 4. Кнопка Try Demo
demoButton.addEventListener("click", function () {
    const language = languageSelect.value;
    demoMessage.textContent = translations[language].demo;
});

// Устанавливаем язык по умолчанию при открытии
changeLanguage("en");