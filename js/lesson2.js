// ============================================
// LESSON 2: КАЛЬКУЛЯТОР
// ============================================

let calculatorDisplay = '0';
let firstNumber = null;
let operation = null;
let waitingForSecondNumber = false;

function initLesson2() {
    // Добавляем слушатели для кнопок с цифрами
    const numberButtons = document.querySelectorAll('[id^="btn-number-"]');
    numberButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const number = this.getAttribute('data-number');
            handleNumberClick(number);
        });
    });
    
    // Для вкладки 2 нужно добавить обработчики кнопок
    const buttons = document.querySelectorAll('#tab-2 button');
    buttons.forEach(btn => {
        const text = btn.textContent.trim();
        if (/^[0-9]$/.test(text)) {
            btn.addEventListener('click', () => handleNumberClick(text));
        } else if (['+', '−', '×', '÷'].includes(text)) {
            btn.addEventListener('click', () => handleOperationClick(text));
        } else if (text === '=') {
            btn.addEventListener('click', handleEquals);
        } else if (text.includes('C')) {
            btn.addEventListener('click', clearCalculator);
        } else if (text === '.') {
            btn.addEventListener('click', () => addDecimalPoint());
        }
    });
}

function handleNumberClick(number) {
    // TODO: Напиши код, который:
    // 1. Если это первое число, замени дисплей на это число
    // 2. Если ввод второго числа, добавь цифру к тексту дисплея
    // 3. Обнови текст дисплея
}

function handleOperationClick(op) {
    // TODO: Напиши код, который:
    // 1. Сохрани текущее число как firstNumber
    // 2. Сохрани операцию (+ − × ÷)
    // 3. Очисти дисплей для нового числа
    // 4. Установи флаг waitingForSecondNumber = true
}

function handleEquals() {
    // TODO: Напиши код, который:
    // 1. Получи второе число из дисплея
    // 2. Вычисли результат в зависимости от operation
    //    - Если '+': результат = firstNumber + secondNumber
    //    - Если '−': результат = firstNumber - secondNumber
    //    - Если '×': результат = firstNumber * secondNumber
    //    - Если '÷': результат = firstNumber / secondNumber
    // 3. Покажи результат на дисплее
    // 4. Сброс переменных
}

function addDecimalPoint() {
    // TODO: Напиши код, который:
    // 1. Проверяет, есть ли уже точка в дисплее
    // 2. Если нет - добавляет '.' к текущему числу
    // 3. Если есть - ничего не делает
}

function clearCalculator() {
    // TODO: Напиши код, который:
    // 1. Обнуляет все переменные (firstNumber, operation и т.д.)
    // 2. Устанавливает дисплей в '0'
}

function updateCalcDisplay() {
    const display = document.getElementById('calc-display');
    display.textContent = calculatorDisplay;
}
