// ==========================================
// 1. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (С СОХРАНЕНИЕМ)
// ==========================================
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    themeButton.textContent = isLight ? "☾" : "☀";
    localStorage.setItem("automind_theme", isLight ? "light" : "dark");
});

if (localStorage.getItem("automind_theme") === "light") {
    document.body.classList.add("light");
    themeButton.textContent = "☾";
}

// ==========================================
// 2. ПЕРЕВОДЫ (EN / RU / HY)
// ==========================================
const languageSelect = document.getElementById("language");

const translations = {
    en: {
        navWorkspace: "AI Studio",
        features: "Features",
        about: "About",
        getStarted: "Get Started",
        tag: "THE FUTURE OF AUTOMOTIVE AI",
        heroTitle: "Your Car.<br>Your AI.<br>Your Control.",
        heroText: "Meet your personal AI automotive assistant. Smarter decisions, better maintenance and a better driving experience.",
        explore: "Explore AutoMind AI →",
        learn: "Learn More",
        stat1: "Smart Diagnostics",
        stat2: "Always Available",
        stat3: "Languages",
        eyebrow: "WHAT WE OFFER",
        featuresTitle: "Everything Your Car Needs",
        featuresText: "One intelligent platform for your automotive life.",
        feature1: "Get help understanding car problems and OBD-II error codes.",
        feature2: "Generate structured, attractive car sale listings in seconds.",
        feature3: "Compare BMW, Mercedes, Audi and find cars by budget.",
        feature4: "Keep track of your vehicle's maintenance history and costs.",
        assistantLabel: "INTERACTIVE WORKSPACE",
        assistantTitle: "AutoMind AI Control Center",
        assistantText: "Diagnose symptoms, decode OBD-II errors, manage your garage, compare cars or create a sale ad.",
        tabDiag: "✦ AI Diagnostic & OBD-II",
        tabGarage: "🔧 My Garage & Costs",
        tabCompare: "⚖ Finder & Compare",
        tabListing: "📝 AI Listing Generator",
        diagTitle: "AI Symptom Assistant",
        diagSub: "Describe your car and issue. AI will ask clarifying questions first.",
        presetOpel: "Example: Opel Zafira 2000 (startup noise)",
        sendBtn: "Send",
        resetChat: "↺ Start new diagnostic",
        obdTitle: "OBD-II Error Code Decoder",
        obdSub: "Enter a diagnostic code (e.g. P0300, P0420, P0171, P0128).",
        decodeBtn: "Decode",
        garageAddTitle: "Add Vehicle & Maintenance",
        garageAddSub: "Saved automatically in your browser (localStorage).",
        addCarBtn: "+ Save to My Garage",
        garageListTitle: "Your Saved Vehicles & Service Estimate",
        garageListSub: "Estimated annual maintenance cost is calculated by engine type and mileage.",
        compareTitle: "Car Finder & Side-by-Side Comparison",
        compareSub: "Filter by max budget and select two models to compare.",
        maxBudget: "Max Budget:",
        listingTitle: "Create a Car Sale Listing",
        listingSub: "Fill in key details — AI generates a structured ad in your selected language.",
        generateAdBtn: "✦ Generate Listing",
        listingPreviewTitle: "Generated Listing Preview",
        listingPreviewSub: "Ready to copy and post on List.am or other marketplaces.",
        copyBtn: "Copy Text",
        aiWelcome: "Hello! Enter your car model and describe what happened. I will ask a few clarifying questions before listing possible causes.",
        disclaimer: "Note: AI analysis is informational and does not replace an in-person inspection by a certified mechanic."
    },
    ru: {
        navWorkspace: "AI Студия",
        features: "Функции",
        about: "О нас",
        getStarted: "Начать",
        tag: "БУДУЩЕЕ АВТОМОБИЛЬНОГО AI",
        heroTitle: "Твой автомобиль.<br>Твой AI.<br>Твой контроль.",
        heroText: "Твой персональный автомобильный AI-помощник. Умные решения, обслуживание и комфорт.",
        explore: "Открыть AutoMind AI →",
        learn: "Подробнее",
        stat1: "Умная диагностика",
        stat2: "Всегда доступен",
        stat3: "Языка",
        eyebrow: "НАШИ ВОЗМОЖНОСТИ",
        featuresTitle: "Всё для твоего автомобиля",
        featuresText: "Одна интеллектуальная платформа для автомобилистов.",
        feature1: "Помощь в понимании неисправностей и расшифровке кодов OBD-II.",
        feature2: "Создание красивых объявлений о продаже авто за секунды.",
        feature3: "Подбор по бюджету и сравнение BMW, Mercedes, Audi.",
        feature4: "История обслуживания и расчёт примерных расходов на ТО.",
        assistantLabel: "РАБОЧЕЕ ПРОСТРАНСТВО",
        assistantTitle: "Центр управления AutoMind AI",
        assistantText: "Диагностика по симптомам, коды OBD-II, гараж, сравнение авто и генератор объявлений.",
        tabDiag: "✦ AI Диагност и OBD-II",
        tabGarage: "🔧 Мой Гараж и ТО",
        tabCompare: "⚖ Подбор и Сравнение",
        tabListing: "📝 AI Объявления",
        diagTitle: "AI-помощник по неисправностям",
        diagSub: "Опиши автомобиль и проблему. Сначала AI задаст уточняющие вопросы.",
        presetOpel: "Пример: Opel Zafira 2000 (звук при запуске)",
        sendBtn: "Отправить",
        resetChat: "↺ Начать новую диагностику",
        obdTitle: "Расшифровка кодов OBD-II",
        obdSub: "Введи код ошибки (например: P0300, P0420, P0171, P0128).",
        decodeBtn: "Расшифровать",
        garageAddTitle: "Добавить авто и запись ТО",
        garageAddSub: "Данные сохраняются в браузере (localStorage).",
        addCarBtn: "+ Сохранить в гараж",
        garageListTitle: "Мои автомобили и оценка расходов",
        garageListSub: "Примерный годовой бюджет ТО рассчитывается по типу двигателя и пробегу.",
        compareTitle: "Подбор по бюджету и сравнение",
        compareSub: "Выбери максимальный бюджет и сравни две модели по характеристикам.",
        maxBudget: "Макс. бюджет:",
        listingTitle: "Создать объявление о продаже",
        listingSub: "Укажи параметры — AI соберёт аккуратный текст на выбранном языке.",
        generateAdBtn: "✦ Сгенерировать объявление",
        listingPreviewTitle: "Готовый текст объявления",
        listingPreviewSub: "Можно сразу скопировать для List.am или другой площадки.",
        copyBtn: "Скопировать текст",
        aiWelcome: "Привет! Укажи марку/год авто и опиши проблему. Я задам пару уточняющих вопросов, а затем предложу возможные причины.",
        disclaimer: "Важно: AI не ставит окончательный диагноз и не заменяет осмотр у квалифицированного механика."
    },
    hy: {
        navWorkspace: "AI Ստուդիա",
        features: "Հնարավորություններ",
        about: "Մեր մասին",
        getStarted: "Սկսել",
        tag: "ԱՎՏՈՄՈՏԻՎ AI-Ի ԱՊԱԳԱՆ",
        heroTitle: "Քո մեքենան։<br>Քո AI-ը։<br>Քո վերահսկողությունը։",
        heroText: "Քո անձնական ավտոմոբիլային AI օգնականը։ Խելացի որոշումներ և ավելի լավ սպասարկում։",
        explore: "Բացել AutoMind AI →",
        learn: "Իմանալ ավելին",
        stat1: "Խելացի ախտորոշում",
        stat2: "Միշտ հասանելի",
        stat3: "Լեզու",
        eyebrow: "ՄԵՐ ՀՆԱՐԱՎՈՐՈՒԹՅՈՒՆՆԵՐԸ",
        featuresTitle: "Ամեն ինչ քո մեքենայի համար",
        featuresText: "Մեկ խելացի հարթակ ավտոմեքենաների սեփականատերերի համար։",
        feature1: "Անսարքությունների վերլուծություն և OBD-II կոդերի բացատրություն։",
        feature2: "Մեքենայի վաճառքի գրագետ հայտարարության ստեղծում AI-ի միջոցով։",
        feature3: "Մեքենաների ընտրություն ըստ բյուջեի և BMW, Mercedes, Audi համեմատություն։",
        feature4: "Սպասարկման պատմություն և ծախսերի նախնական հաշվարկ։",
        assistantLabel: "ԱՇԽԱՏԱՆՔԱՅԻՆ ՏԱՐԱԾՔ",
        assistantTitle: "AutoMind AI Կառավարման Կենտրոն",
        assistantText: "Ախտորոշում, OBD-II կոդեր, ավտոտնակ, համեմատություն և հայտարարությունների ստեղծում։",
        tabDiag: "✦ AI Ախտորոշում և OBD-II",
        tabGarage: "🔧 Իմ Ավտոտնակը",
        tabCompare: "⚖ Ընտրություն և Համեմատություն",
        tabListing: "📝 AI Հայտարարություն",
        diagTitle: "AI Անսարքությունների Օգնական",
        diagSub: "Նկարագրիր մեքենան և խնդիրը։ AI-ը նախ կտա ճշտող հարցեր։",
        presetOpel: "Օրինակ՝ Opel Zafira 2000 (ձայն գործարկման ժամանակ)",
        sendBtn: "Ուղարկել",
        resetChat: "↺ Սկսել նոր ախտորոշում",
        obdTitle: "OBD-II Սխալի Կոդերի Վերծանում",
        obdSub: "Մուտքագրիր կոդը (օրինակ՝ P0300, P0420, P0171, P0128)։",
        decodeBtn: "Վերծանել",
        garageAddTitle: "Ավելացնել մեքենա և սպասարկում",
        garageAddSub: "Տվյալները պահպանվում են դիտարկիչում (localStorage)։",
        addCarBtn: "+ Պահպանել ավտոտնակում",
        garageListTitle: "Իմ մեքենաները և ծախսերի հաշվարկ",
        garageListSub: "Տարեկան սպասարկման մոտավոր ծախսը հաշվարկվում է ըստ շարժիչի և վազքի։",
        compareTitle: "Մեքենաների ընտրություն և համեմատություն",
        compareSub: "Ընտրիր առավելագույն բյուջեն և համեմատիր երկու մոդել։",
        maxBudget: "Առավելագույն բյուջե՝",
        listingTitle: "Ստեղծել վաճառքի հայտարարություն",
        listingSub: "Լրացրու տվյալները — AI-ը կպատրաստի տեքստը ընտրված լեզվով։",
        generateAdBtn: "✦ Ստեղծել հայտարարություն",
        listingPreviewTitle: "Պատրաստի հայտարարություն",
        listingPreviewSub: "Կարող ես պատճենել և տեղադրել List.am-ում։",
        copyBtn: "Պատճենել տեքստը",
        aiWelcome: "Բարև։ Նշիր մեքենայի մակնիշը և նկարագրիր խնդիրը։ Ես նախ կտամ մի քանի ճշտող հարց։",
        disclaimer: "Կարևոր է․ AI-ի ենթադրությունը չի փոխարինում մասնագետ մեխանիկի զննմանը։"
    }
};

function currentLang() {
    return languageSelect.value;
}

function changeLanguage(language) {
    const selected = translations[language];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
        const key = el.dataset.i18n;
        if (selected[key]) {
            el.innerHTML = selected[key];
        }
    });
    document.documentElement.lang = language;
    renderGarage();
}

languageSelect.addEventListener("change", function () {
    changeLanguage(currentLang());
    if (diagStep === 0) resetDiagnosticChat();
});

// ==========================================
// 3. ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК
// ==========================================
function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-panel").forEach(panel => {
        panel.classList.toggle("active", panel.id === "panel-" + tabName);
    });
}

document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.querySelectorAll(".feature-card").forEach(card => {
    card.addEventListener("click", () => {
        switchTab(card.dataset.openTab);
        document.getElementById("workspace").scrollIntoView({ behavior: "smooth" });
    });
});

// ==========================================
// 4. МОДУЛЬ 1А: AI-ДИАГНОСТИКА ПО СИМПТОМАМ
// ==========================================
const chatBox = document.getElementById("chatBox");
const diagForm = document.getElementById("diagForm");
const diagCarInput = document.getElementById("diagCarInput");
const diagSymptomInput = document.getElementById("diagSymptomInput");
let diagStep = 0;
let savedCarContext = "";

function appendMessage(sender, htmlText) {
    const div = document.createElement("div");
    div.className = "chat-msg " + sender;
    div.innerHTML = htmlText;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function resetDiagnosticChat() {
    chatBox.innerHTML = "";
    diagStep = 0;
    savedCarContext = "";
    appendMessage("ai", translations[currentLang()].aiWelcome);
}

document.getElementById("presetOpelBtn").addEventListener("click", function () {
    diagCarInput.value = "Opel Zafira 2000";
    diagSymptomInput.value = "При запуске двигателя слышен странный звук";
});

document.getElementById("resetDiagBtn").addEventListener("click", resetDiagnosticChat);

diagForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const car = diagCarInput.value.trim();
    const text = diagSymptomInput.value.trim();
    if (!car || !text) return;

    appendMessage("user", `<strong>${car}:</strong> ${text}`);
    diagSymptomInput.value = "";

    if (diagStep === 0) {
        savedCarContext = car;
        diagStep = 1;
        appendMessage(
            "ai",
            `Понял, проверяем <strong>${savedCarContext}</strong>. Чтобы сузить причины, уточни 3 детали:<br>
            1) Звук появляется только <b>на холодную</b> или при каждом запуске?<br>
            2) Какой характер звука: <b>металлический стук/лязг</b>, <b>свист ремня</b> или <b>скрежет стартера</b>?<br>
            3) Пропадает ли звук через 3–10 секунд после запуска?`
        );
    } else {
        diagStep = 0;
        appendMessage(
            "ai",
            `<strong>Предварительный разбор для ${savedCarContext}:</strong><br>
            • <b>Гидрокомпенсаторы или натяжитель цепи/ремня ГРМ</b> — частая причина кратковременного стука на холодном запуске, пока не поднялось давление масла.<br>
            • <b>Бендикс стартера или приводной ремень</b> — если звук похож на скрежет или свист в момент прокрутки.<br>
            • <b>Что проверить в первую очередь:</b> уровень и вязкость моторного масла, натяжение приводного ремня и отсутствие ошибок в ЭБУ.<br>
            <span class="disclaimer-note">${translations[currentLang()].disclaimer}</span>`
        );
    }
});

// ==========================================
// 5. МОДУЛЬ 1Б: РАСШИФРОВКА OBD-II КОДОВ
// ==========================================
const obdDatabase = {
    P0300: {
        title: "Random / Multiple Cylinder Misfire Detected",
        ru: "Случайные или множественные пропуски зажигания в цилиндрах.",
        check: "Свечи зажигания, катушки, высоковольтные провода, давление топлива или подсос воздуха."
    },
    P0420: {
        title: "Catalyst System Efficiency Below Threshold (Bank 1)",
        ru: "Низкая эффективность работы катализатора.",
        check: "Датчики кислорода (лямбда-зонды), герметичность выхлопа, состояние катализатора."
    },
    P0171: {
        title: "System Too Lean (Bank 1)",
        ru: "Слишком бедная топливовоздушная смесь.",
        check: "Подсос воздуха во впуске, датчик массового расхода воздуха (ДМРВ/MAF), топливный насос или фильтр."
    },
    P0128: {
        title: "Coolant Thermostat Temperature Below Regulating Temperature",
        ru: "Температура охлаждающей жидкости ниже нормы прогрева.",
        check: "Заклинивший в открытом положении термостат или датчик температуры ОЖ."
    }
};

function decodeObdCode(rawCode) {
    const code = rawCode.trim().toUpperCase();
    const resultBox = document.getElementById("obdResult");

    if (obdDatabase[code]) {
        const item = obdDatabase[code];
        resultBox.innerHTML = `
            <span class="obd-badge">${code}</span>
            <h4>${item.title}</h4>
            <p>${item.ru}</p>
            <p style="margin-top:8px;"><strong>Что проверить:</strong> ${item.check}</p>
            <span class="disclaimer-note">${translations[currentLang()].disclaimer}</span>
        `;
    } else if (/^[PCBU][0-9A-F]{4}$/.test(code)) {
        const systemMap = {
            P: "Powertrain (Двигатель и трансмиссия)",
            C: "Chassis (Ходовая часть и ABS/ESP)",
            B: "Body (Кузовная электроника и подушки)",
            U: "Network (Шина данных CAN)"
        };
        resultBox.innerHTML = `
            <span class="obd-badge">${code}</span>
            <h4>Код системы: ${systemMap[code[0]]}</h4>
            <p>Стандартный 5-значный диагностический код OBD-II. Для точной расшифровки под конкретную марку подключите сканер и проверьте стоп-кадр (Freeze Frame).</p>
            <span class="disclaimer-note">${translations[currentLang()].disclaimer}</span>
        `;
    } else {
        resultBox.innerHTML = `<p>Введите корректный 5-значный код OBD-II (например, <strong>P0300</strong> или <strong>P0420</strong>).</p>`;
    }
}

document.getElementById("obdForm").addEventListener("submit", function (e) {
    e.preventDefault();
    decodeObdCode(document.getElementById("obdInput").value);
});

document.querySelectorAll(".obd-quick").forEach(btn => {
    btn.addEventListener("click", function () {
        document.getElementById("obdInput").value = btn.dataset.code;
        decodeObdCode(btn.dataset.code);
    });
});

// ==========================================
// 6. МОДУЛЬ 2: МОЙ ГАРАЖ И ОЦЕНКА РАСХОДОВ
// ==========================================
const STORAGE_KEY = "automind_garage_v1";
let garageCars = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
    {
        id: 1,
        name: "BMW 530i G30",
        year: 2019,
        mileage: 112000,
        engine: "petrol",
        lastService: "Замена масла 5W-30 и фильтров на 110,000 км"
    }
];

function estimateAnnualCost(car) {
    const baseByEngine = { petrol: 420, diesel: 490, hybrid: 360, ev: 220 };
    const ageFactor = car.year < 2012 ? 1.35 : 1.0;
    const mileageFactor = car.mileage > 150000 ? 1.25 : 1.0;
    return Math.round((baseByEngine[car.engine] || 400) * ageFactor * mileageFactor);
}

function renderGarage() {
    const list = document.getElementById("garageList");
    list.innerHTML = "";

    garageCars.forEach(car => {
        const annualCost = estimateAnnualCost(car);
        const div = document.createElement("div");
        div.className = "garage-item";
        div.innerHTML = `
            <div>
                <h4>${car.name} (${car.year})</h4>
                <p>Пробег: <b>${Number(car.mileage).toLocaleString()} км</b> · Тип: <b>${car.engine.toUpperCase()}</b></p>
                <p>Последнее ТО: ${car.lastService}</p>
                <p style="color: var(--success); margin-top:4px;">Оценка планового ТО в год: <b>~$${annualCost}</b></p>
            </div>
            <button class="delete-btn" data-id="${car.id}">✕</button>
        `;
        list.appendChild(div);
    });

    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", function () {
            const id = Number(btn.dataset.id);
            garageCars = garageCars.filter(c => c.id !== id);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(garageCars));
            renderGarage();
        });
    });
}

document.getElementById("garageForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const newCar = {
        id: Date.now(),
        name: document.getElementById("garageCarName").value.trim(),
        year: Number(document.getElementById("garageYear").value),
        mileage: Number(document.getElementById("garageMileage").value),
        engine: document.getElementById("garageEngine").value,
        lastService: document.getElementById("garageLastService").value.trim()
    };
    garageCars.unshift(newCar);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(garageCars));
    e.target.reset();
    renderGarage();
});

// ==========================================
// 7. МОДУЛЬ 3: ПОДБОР И СРАВНЕНИЕ АВТО
// ==========================================
const carCatalog = [
    { id: "opel", name: "Opel Zafira 1.8", price: 5200, power: "125 hp", zeroTo100: "11.5 s", drive: "FWD", consumption: "8.4 L/100km" },
    { id: "bmw5", name: "BMW 530i xDrive (G30)", price: 29500, power: "252 hp", zeroTo100: "6.0 s", drive: "AWD", consumption: "7.8 L/100km" },
    { id: "mb_e", name: "Mercedes-Benz E300 (W213)", price: 31000, power: "245 hp", zeroTo100: "6.2 s", drive: "RWD / AWD", consumption: "8.0 L/100km" },
    { id: "audi_a6", name: "Audi A6 45 TFSI Quattro", price: 30500, power: "245 hp", zeroTo100: "6.0 s", drive: "AWD", consumption: "7.6 L/100km" },
    { id: "porsche", name: "Porsche Macan S", price: 48000, power: "354 hp", zeroTo100: "5.1 s", drive: "AWD", consumption: "9.8 L/100km" }
];

const budgetRange = document.getElementById("budgetRange");
const budgetValue = document.getElementById("budgetValue");
const compareCarA = document.getElementById("compareCarA");
const compareCarB = document.getElementById("compareCarB");

function renderFinder() {
    const maxBudget = Number(budgetRange.value);
    budgetValue.textContent = "$" + maxBudget.toLocaleString();
    const grid = document.getElementById("finderGrid");
    grid.innerHTML = "";

    carCatalog
        .filter(c => c.price <= maxBudget)
        .forEach(car => {
            const card = document.createElement("div");
            card.className = "mini-car-card";
            card.innerHTML = `
                <strong>${car.name}</strong>
                <span>$${car.price.toLocaleString()}</span>
                <small>${car.power} · 0-100: ${car.zeroTo100} · ${car.drive}</small>
            `;
            grid.appendChild(card);
        });
}

function initCompareSelectors() {
    carCatalog.forEach((car, index) => {
        compareCarA.add(new Option(car.name, car.id, index === 1, index === 1));
        compareCarB.add(new Option(car.name, car.id, index === 2, index === 2));
    });
    renderComparisonTable();
}

function renderComparisonTable() {
    const a = carCatalog.find(c => c.id === compareCarA.value);
    const b = carCatalog.find(c => c.id === compareCarB.value);
    if (!a || !b) return;

    document.getElementById("compareTableWrap").innerHTML = `
        <table class="compare-table">
            <thead>
                <tr>
                    <th>Параметр</th>
                    <th>${a.name}</th>
                    <th>${b.name}</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>Средняя цена</td><td>$${a.price.toLocaleString()}</td><td>$${b.price.toLocaleString()}</td></tr>
                <tr><td>Мощность</td><td>${a.power}</td><td>${b.power}</td></tr>
                <tr><td>Разгон 0–100 км/ч</td><td>${a.zeroTo100}</td><td>${b.zeroTo100}</td></tr>
                <tr><td>Привод</td><td>${a.drive}</td><td>${b.drive}</td></tr>
                <tr><td>Средний расход</td><td>${a.consumption}</td><td>${b.consumption}</td></tr>
            </tbody>
        </table>
    `;
}

budgetRange.addEventListener("input", renderFinder);
compareCarA.addEventListener("change", renderComparisonTable);
compareCarB.addEventListener("change", renderComparisonTable);

// ==========================================
// 8. МОДУЛЬ 4: AI-ГЕНЕРАТОР ОБЪЯВЛЕНИЙ
// ==========================================
document.getElementById("listingForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const model = document.getElementById("listModel").value.trim();
    const year = document.getElementById("listYear").value;
    const price = Number(document.getElementById("listPrice").value).toLocaleString();
    const mileage = Number(document.getElementById("listMileage").value).toLocaleString();
    const features = document.getElementById("listFeatures").value.trim();
    const lang = currentLang();

    const templates = {
        en: `🚘 ${model} (${year}) — $${price}\n\n• Mileage: ${mileage} km\n• Condition & Highlights: ${features}\n• Maintenance: Serviced on schedule, ready for any inspection.\n\n📩 Message or call for viewing and test drive.`,
        ru: `🚘 Продаётся ${model}, ${year} г. — $${price}\n\n• Пробег: ${mileage} км\n• Комплектация и состояние: ${features}\n• Обслуживание: Своевременное ТО, автомобиль полностью готов к проверкам на любом СТО.\n\n📩 Пишите или звоните для осмотра и тест-драйва.`,
        hy: `🚘 Վաճառվում է ${model}, ${year} թ. — $${price}\n\n• Վազքը՝ ${mileage} կմ\n• Առանձնահատկություններ՝ ${features}\n• Սպասարկում՝ Ժամանակին սպասարկված, պատրաստ է ցանկացած ստուգման։\n\n📩 Գրեք կամ զանգահարեք դիտման համար։`
    };

    document.getElementById("listingOutput").value = templates[lang];
});

document.getElementById("copyListingBtn").addEventListener("click", function () {
    const out = document.getElementById("listingOutput");
    if (!out.value) return;
    navigator.clipboard.writeText(out.value);
    this.textContent = "✓ Copied!";
    setTimeout(() => {
        this.textContent = translations[currentLang()].copyBtn;
    }, 1500);
});

// ==========================================
// ЗАПУСК ПРИ ОТКРЫТИИ СТРАНИЦЫ
// ==========================================
changeLanguage("en");
resetDiagnosticChat();
decodeObdCode("P0300");
renderGarage();
renderFinder();
initCompareSelectors();