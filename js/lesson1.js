// ============================================
// LESSON 1: СЧЁТЧИК (COUNTER)
// ============================================
// Студент должен заполнить эти функции:

// Глобальная переменная для хранения значения счётчика
let counterValue = 0;

function initLesson1() {
    // Добавляем слушатели событий на кнопки
    document.getElementById('btn-increase').addEventListener('click', incrementCounter);
    document.getElementById('btn-decrease').addEventListener('click', decrementCounter);
    document.getElementById('btn-reset').addEventListener('click', resetCounter);
}

// ФУНКЦИЯ 1: Увеличить значение на 1
function incrementCounter() {
    // TODO: Напиши код, который:
    // 1. Увеличивает переменную counterValue на 1
    // 2. Вызывает функцию updateDisplay()
}

// ФУНКЦИЯ 2: Уменьшить значение на 1
function decrementCounter() {
    // TODO: Напиши код, который:
    // 1. Уменьшает переменную counterValue на 1
    // 2. Вызывает функцию updateDisplay()
}

// ФУНКЦИЯ 3: Обнулить значение
function resetCounter() {
    // TODO: Напиши код, который:
    // 1. Устанавливает counterValue = 0
    // 2. Вызывает функцию updateDisplay()
}

// ФУНКЦИЯ 4: Обновить текст на странице
function updateDisplay() {
    // TODO: Напиши код, который:
    // 1. Находит элемент с id="counter-display"
    // 2. Устанавливает его текст равным counterValue
    // Подсказка: используй document.getElementById()
    // Подсказка: используй .textContent или .innerHTML
}