
// 1. Генерация случайного имени
function generateName() {
    const names = [
        "Ариэль",
        "Торин",
        "Элвин",
        "Лиара",
        "Каэл",
        "Мира",
        "Дарион",
        "Элора"
    ];

    return names[Math.floor(Math.random() * names.length)];
}


// 2. Бросок игрального кубика
function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}


// 3. Распределение характеристик
function assignStats() {
    const stats = {
        "Сила": rollDice(6) + rollDice(6) + rollDice(6),
        "Ловкость": rollDice(6) + rollDice(6) + rollDice(6),
        "Телосложение": rollDice(6) + rollDice(6) + rollDice(6),
        "Интеллект": rollDice(6) + rollDice(6) + rollDice(6),
        "Мудрость": rollDice(6) + rollDice(6) + rollDice(6),
        "Харизма": rollDice(6) + rollDice(6) + rollDice(6)
    };

    return stats;
}


// 4. Генерация расы
function generateRace() {
    const races = [
        "Человек",
        "Эльф",
        "Дварф",
        "Полурослик",
        "Орк",
        "Гном"
    ];

    return races[Math.floor(Math.random() * races.length)];
}


// 5. Генерация класса
function generateClass() {
    const classes = [
        "Воин",
        "Маг",
        "Плут",
        "Жрец",
        "Паладин",
        "Бард",
        "Варвар"
    ];

    return classes[Math.floor(Math.random() * classes.length)];
}


// 6. Расчёт модификатора
function calculateModifier(statValue) {
    return Math.floor((statValue - 10) / 2);
}


// 7. Генерация предыстории
function generateBackstory() {
    const beginnings = [
        "Родился в маленькой деревне",
        "Вырос среди кочевников",
        "Был учеником известного мага",
        "Потерял память после пьянки",
        "Когда-то служил королевской армии",
        "С детства мечтал о приключениях"
    ];

    const endings = [
        "и теперь ищет древние сокровища.",
        "и поклялся отомстить гильдии наёмников.",
        "но однажды решил изменить свою судьбу.",
        "и надеется раскрыть старую тайну.",
        "и мечтает стать настоящей легендой.",
        "и теперь путешествует в поисках ответов."
    ];

    return `${beginnings[Math.floor(Math.random() * beginnings.length)]} ${
        endings[Math.floor(Math.random() * endings.length)]
    }`;
}


// 8. Формирование карточки персонажа
function formatCharacterCard(name, race, charClass, stats, backstory) {
    let statsHTML = "";

    for (const [stat, value] of Object.entries(stats)) {
        const modifier = calculateModifier(value);

        statsHTML += `
            <div class="stat">
                <span>${stat}</span>
                <strong>${value} (${modifier >= 0 ? "+" : ""}${modifier})</strong>
            </div>
        `;
    }

    return `
        <h2>${name}</h2>

        <div class="tags">
            <span class="tag">${race}</span>
            <span class="tag">${charClass}</span>
        </div>

        <hr>

        <h3>Характеристики</h3>

        ${statsHTML}

        <h3>Предыстория</h3>

        <p class="backstory">${backstory}</p>
    `;
}


// Главная функция
function main() {
    const name = generateName();
    const race = generateRace();
    const charClass = generateClass();
    const stats = assignStats();
    const backstory = generateBackstory();

    const card = formatCharacterCard(
        name,
        race,
        charClass,
        stats,
        backstory
    );

    document.getElementById("characterCard").innerHTML = card;
}


// Обработка нажатия кнопки
document.getElementById("generateButton").addEventListener("click", main);
