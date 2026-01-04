// ============================================
// LESSON 5: ГЕНЕРАТОР СЛУЧАЙНЫХ ЧИСЕЛ
// ============================================

function initLesson5() {
    document.getElementById('btn-generate-one').addEventListener('click', generateOne);
    document.getElementById('btn-generate-ten').addEventListener('click', generateTen);
}

function generateOne() {
    // TODO: Напиши код, который:
    // 1. Получает значения min и max из input элементов
    // 2. Получает точность из select элемента
    // 3. Генерирует одно случайное число в этом диапазоне
    // 4. Выводит результат в div с id="result-display"
}

function generateTen() {
    // TODO: Напиши код, который:
    // 1. Генерирует 10 случайных чисел
    // 2. Выводит их в таблицу
    // 3. Показывает таблицу в div с id="results-table"
}

function generateRandomNumber(min, max, decimals) {
    // TODO: Напиши код, который:
    // 1. Генерирует случайное число между min и max
    // 2. Округляет его до нужного количества знаков после запятой
    // 3. Возвращает результат
    // Подсказка: Math.random() * (max - min) + min
    // Подсказка: .toFixed(decimals)
}
