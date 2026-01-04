// ============================================
// LESSON 7: ИГРА ANGRY BIRDS (СВИНКА И АПЕЛЬСИНЫ)
// ============================================

let gameState = {
    score: 0,
    lives: 3,
    level: 1,
    isPlaying: false,
    oranges: [],
    pigX: 0,
    pigY: 0
};

let gameConfig = {
    spawnInterval: 2000,
    despawnTimeout: 5000,
    minDistance: 50
};

function initLesson7() {
    const container = document.getElementById('game-container');
    const pig = document.getElementById('pig');
    
    document.getElementById('btn-start-game').addEventListener('click', startGame);
    document.getElementById('btn-reset-game').addEventListener('click', resetGame);
    document.getElementById('btn-next-level').addEventListener('click', nextLevel);
    
    container.addEventListener('click', function(e) {
        if (!gameState.isPlaying) return;
        movePig(e);
    });
    
    // Начальное положение свинки
    const rect = container.getBoundingClientRect();
    gameState.pigX = rect.width / 2;
    gameState.pigY = rect.height - 60;
}

function startGame() {
    // TODO: Напиши код, который:
    // 1. Устанавливает isPlaying = true
    // 2. Сбрасывает score и lives
    // 3. Скрывает кнопку "Начать игру"
    // 4. Показывает кнопку "Следующий уровень"
    // 5. Запускает создание апельсинов (спавн)
}

function movePig(e) {
    // TODO: Напиши код, который:
    // 1. Получает координаты клика (e.clientX, e.clientY)
    // 2. Учитывает позицию контейнера
    // 3. Обновляет gameState.pigX и gameState.pigY
    // 4. Перемещает элемент с id="pig" на новое место
    // Подсказка: pig.style.left и pig.style.top
    // Подсказка: transform: translate(-50%, -100%)
}

function createOrange() {
    // TODO: Напиши код, который:
    // 1. Создаёт новый элемент для апельсина
    // 2. Размещает его на случайной позиции в контейнере
    // 3. Добавляет его на страницу
    // 4. Добавляет в массив gameState.oranges
    // 5. После despawnTimeout удаляет апельсин (жизнь - 1)
}

function checkCollision() {
    // TODO: Напиши код, который:
    // 1. Для каждого апельсина в gameState.oranges:
    //    a. Вычисляет расстояние между свинкой и апельсином
    //    b. Если расстояние < minDistance - собрали апельсин!
    // 2. Если апельсин собран - удаляет его и добавляет 5 очков
    // Подсказка: Math.hypot(dx, dy) вычисляет расстояние
}

function collectOrange(orangeId) {
    // TODO: Напиши код, который:
    // 1. Увеличивает score на 5
    // 2. Удаляет апельсин с id=orangeId из DOM
    // 3. Удаляет апельсин из массива gameState.oranges
    // 4. Обновляет дисплей очков
}

function decreaseHealth() {
    // TODO: Напиши код, который:
    // 1. Уменьшает lives на 1
    // 2. Обновляет дисплей жизней
    // 3. Если lives <= 0 - конец игры
}

function nextLevel() {
    // TODO: Напиши код, который:
    // 1. Увеличивает level на 1
    // 2. Уменьшает spawnInterval (апельсины появляются чаще)
    // 3. Очищает все текущие апельсины
    // 4. Перезапускает игру
    // 5. Обновляет дисплей уровня
}

function resetGame() {
    // TODO: Напиши код, который:
    // 1. Сбрасывает все переменные gameState
    // 2. Очищает все апельсины
    // 3. Показывает кнопку "Начать игру"
    // 4. Скрывает кнопку "Следующий уровень"
    // 5. Сохраняет результат в таблицу лидеров
}

function saveScore(name, score) {
    // TODO: Напиши код, который:
    // 1. Получает текущую таблицу лидеров из localStorage
    // 2. Добавляет новый результат
    // 3. Сортирует по очкам (убывание)
    // 4. Сохраняет только топ-10
    // 5. Сохраняет обратно в localStorage
    // Подсказка: JSON.stringify() и JSON.parse()
}

function loadLeaderboard() {
    // TODO: Напиши код, который:
    // 1. Загружает данные из localStorage
    // 2. Возвращает массив результатов
    // 3. Если данных нет - возвращает пустой массив
}

function displayLeaderboard() {
    // TODO: Напиши код, который:
    // 1. Загружает таблицу лидеров
    // 2. Создаёт HTML таблицу
    // 3. Выводит в элемент с id="leaderboard-body"
}
