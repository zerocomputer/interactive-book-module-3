// ============================================
// LESSON 3: УГАДАЙ ЧИСЛО (GUESS THE NUMBER)
// ============================================

let secretNumber = null;
let attempts = 0;

function initLesson3() {
    document.getElementById('btn-check').addEventListener('click', checkGuess);
    document.getElementById('btn-new-game').addEventListener('click', startNewGame);
    document.getElementById('guess-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkGuess();
    });
    startNewGame();
}

function startNewGame() {
    // TODO: Напиши код, который:
    // 1. Генерирует случайное число от 1 до 100
    //    Подсказка: Math.floor(Math.random() * 100) + 1
    // 2. Устанавливает attempts = 0
    // 3. Очищает поле ввода
    // 4. Показывает сообщение "Введи число от 1 до 100"
}

function checkGuess() {
    // TODO: Напиши код, который:
    // 1. Получает число из input с id="guess-input"
    // 2. Увеличивает счётчик attempts на 1
    // 3. Сравнивает число с secretNumber:
    //    - Если равно: показать "Ты угадал! N попыток"
    //    - Если больше: показать "Число МЕНЬШЕ"
    //    - Если меньше: показать "Число БОЛЬШЕ"
    // 4. Обновляет счётчик попыток
}