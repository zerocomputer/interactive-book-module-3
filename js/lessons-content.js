// ============================================
// LESSONS-CONTENT.JS
// Содержимое HTML для каждого урока
// ============================================

// ============================================
// УРОК 1: СЧЁТЧИК
// ============================================

function createLesson1HTML() {
    return `
        <h2 class="lesson-title">📊 Урок 1: Счётчик</h2>
        <p class="lesson-description">
            В этом уроке ты создашь простой счётчик, который умеет считать в обе стороны! 
            Нажимай кнопки "Плюс" и "Минус", чтобы увеличить или уменьшить значение.
        </p>
        
        <div class="interactive-area">
            <div>
                <div class="display" id="counter-display">0</div>
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <button class="btn btn-primary" id="btn-decrease">➖ Минус</button>
                    <button class="btn btn-danger" id="btn-reset">🔄 Обнулить</button>
                    <button class="btn btn-success" id="btn-increase">➕ Плюс</button>
                </div>
            </div>
        </div>
        
        <div class="lesson-hint">
            💡 <strong>Подсказка:</strong> Используй переменную для хранения текущего значения счётчика. 
            Каждая кнопка должна изменять это значение и обновлять дисплей.
        </div>
    `;
}

function getLesson1Code() {
    return `// УРОК 1: СЧЁТЧИК

let counterValue = 0;

function initLesson1() {
    document.getElementById('btn-increase').addEventListener('click', incrementCounter);
    document.getElementById('btn-decrease').addEventListener('click', decrementCounter);
    document.getElementById('btn-reset').addEventListener('click', resetCounter);
}

function incrementCounter() {
    counterValue = counterValue + 1;
    updateDisplay();
}

function decrementCounter() {
    counterValue = counterValue - 1;
    updateDisplay();
}

function resetCounter() {
    counterValue = 0;
    updateDisplay();
}

function updateDisplay() {
    const display = document.getElementById('counter-display');
    display.textContent = counterValue;
}`;
}

// ============================================
// УРОК 2: КАЛЬКУЛЯТОР
// ============================================

function createLesson2HTML() {
    return `
        <h2 class="lesson-title">🧮 Урок 2: Калькулятор</h2>
        <p class="lesson-description">
            Создай свой собственный калькулятор! Он должен складывать, вычитать, умножать и делить числа.
            Вводи числа, выбирай операцию и получай результат.
        </p>
        
        <div class="interactive-area">
            <div style="width: 100%; max-width: 300px;">
                <div class="display" id="calc-display">0</div>
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
                    <button class="btn btn-light" style="border: 1px solid #ddd;">7</button>
                    <button class="btn btn-light" style="border: 1px solid #ddd;">8</button>
                    <button class="btn btn-light" style="border: 1px solid #ddd;">9</button>
                    <button class="btn btn-warning">÷</button>
                    
                    <button class="btn btn-light" style="border: 1px solid #ddd;">4</button>
                    <button class="btn btn-light" style="border: 1px solid #ddd;">5</button>
                    <button class="btn btn-light" style="border: 1px solid #ddd;">6</button>
                    <button class="btn btn-warning">×</button>
                    
                    <button class="btn btn-light" style="border: 1px solid #ddd;">1</button>
                    <button class="btn btn-light" style="border: 1px solid #ddd;">2</button>
                    <button class="btn btn-light" style="border: 1px solid #ddd;">3</button>
                    <button class="btn btn-warning">−</button>
                    
                    <button class="btn btn-light" style="border: 1px solid #ddd; grid-column: span 2;">0</button>
                    <button class="btn btn-light" style="border: 1px solid #ddd;">.</button>
                    <button class="btn btn-warning">+</button>
                </div>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 8px;">
                    <button class="btn btn-danger" style="width: 100%;">C (Очистить)</button>
                    <button class="btn btn-success" style="width: 100%;">=</button>
                </div>
            </div>
        </div>
        
        <div class="lesson-hint">
            💡 <strong>Подсказка:</strong> Сохраняй первое число, операцию и второе число отдельно. 
            Когда нажимают "=", вычисли результат в зависимости от операции.
        </div>
    `;
}

function getLesson2Code() {
    return `// УРОК 2: КАЛЬКУЛЯТОР

let calculatorDisplay = '0';
let firstNumber = null;
let operation = null;
let waitingForSecondNumber = false;

function handleNumberClick(number) {
    if (waitingForSecondNumber) {
        calculatorDisplay = number;
        waitingForSecondNumber = false;
    } else {
        calculatorDisplay = calculatorDisplay === '0' ? number : calculatorDisplay + number;
    }
    updateCalcDisplay();
}

function handleOperationClick(op) {
    firstNumber = parseFloat(calculatorDisplay);
    operation = op;
    waitingForSecondNumber = true;
}

function handleEquals() {
    let secondNumber = parseFloat(calculatorDisplay);
    let result;
    
    if (operation === '+') {
        result = firstNumber + secondNumber;
    } else if (operation === '−') {
        result = firstNumber - secondNumber;
    } else if (operation === '×') {
        result = firstNumber * secondNumber;
    } else if (operation === '÷') {
        result = firstNumber / secondNumber;
    }
    
    calculatorDisplay = result.toString();
    firstNumber = null;
    operation = null;
    updateCalcDisplay();
}

function addDecimalPoint() {
    if (!calculatorDisplay.includes('.')) {
        calculatorDisplay += '.';
        updateCalcDisplay();
    }
}

function clearCalculator() {
    calculatorDisplay = '0';
    firstNumber = null;
    operation = null;
    waitingForSecondNumber = false;
    updateCalcDisplay();
}

function updateCalcDisplay() {
    const display = document.getElementById('calc-display');
    display.textContent = calculatorDisplay;
}`;
}

// ============================================
// УРОК 3: УГАДАЙ ЧИСЛО
// ============================================

function createLesson3HTML() {
    return `
        <h2 class="lesson-title">🎲 Урок 3: Угадай число</h2>
        <p class="lesson-description">
            Компьютер загадывает число от 1 до 100. Твоя задача - угадать его! 
            После каждой попытки получишь подсказку: число больше или меньше загаданного.
        </p>
        
        <div class="interactive-area">
            <div style="width: 100%; max-width: 400px;">
                <div id="game-message" style="font-size: 18px; font-weight: bold; color: #667eea; margin-bottom: 20px; text-align: center;">
                    Введи число от 1 до 100
                </div>
                <input type="number" id="guess-input" placeholder="Введи число..." min="1" max="100" style="width: 100%; font-size: 16px; padding: 12px; margin-bottom: 15px;">
                <div style="display: flex; gap: 10px;">
                    <button class="btn btn-primary" style="flex: 1;" id="btn-check">Проверить</button>
                    <button class="btn btn-secondary" style="flex: 1;" id="btn-new-game">Новая игра</button>
                </div>
                <div style="margin-top: 15px; font-size: 16px;">
                    <p>📊 Попыток: <strong id="attempts">0</strong></p>
                </div>
            </div>
        </div>
        
        <div class="lesson-hint">
            💡 <strong>Подсказка:</strong> Используй Math.random() для загадывания числа. 
            Сравни введённое число с загаданным и дай пользователю подсказку.
        </div>
    `;
}

function getLesson3Code() {
    return `// УРОК 3: УГАДАЙ ЧИСЛО

let secretNumber = null;
let attempts = 0;

function startNewGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    document.getElementById('guess-input').value = '';
    document.getElementById('game-message').textContent = 'Введи число от 1 до 100';
    document.getElementById('attempts').textContent = '0';
}

function checkGuess() {
    const guess = parseInt(document.getElementById('guess-input').value);
    attempts++;
    
    if (guess === secretNumber) {
        document.getElementById('game-message').textContent = 
            'Ты угадал! 🎉 Потребовалось ' + attempts + ' попыток';
    } else if (guess > secretNumber) {
        document.getElementById('game-message').textContent = 'Число МЕНЬШЕ ↓';
    } else {
        document.getElementById('game-message').textContent = 'Число БОЛЬШЕ ↑';
    }
    
    document.getElementById('attempts').textContent = attempts;
}`;
}

// ============================================
// УРОК 4: РИСОВАЛКА
// ============================================

function createLesson4HTML() {
    return `
        <h2 class="lesson-title">🎨 Урок 4: Рисовалка</h2>
        <p class="lesson-description">
            Рисуй прямо в этом окне! Используй разные цвета и размеры кисти. 
            Это отличный способ научиться работать с Canvas и обработкой событий мыши.
        </p>
        
        <div style="margin-bottom: 15px; display: flex; gap: 15px; flex-wrap: wrap; align-items: center;">
            <div>
                <label style="font-weight: bold;">Цвет:</label>
                <div style="display: flex; gap: 8px; margin-top: 8px;">
                    <button class="color-btn" data-color="#000000" style="background: #000000; width: 35px; height: 35px; border-radius: 5px; border: 2px solid #ddd;"></button>
                    <button class="color-btn" data-color="#FF0000" style="background: #FF0000; width: 35px; height: 35px; border-radius: 5px; border: 2px solid #ddd;"></button>
                    <button class="color-btn" data-color="#00FF00" style="background: #00FF00; width: 35px; height: 35px; border-radius: 5px; border: 2px solid #ddd;"></button>
                    <button class="color-btn" data-color="#0000FF" style="background: #0000FF; width: 35px; height: 35px; border-radius: 5px; border: 2px solid #ddd;"></button>
                    <button class="color-btn" data-color="#FFFF00" style="background: #FFFF00; width: 35px; height: 35px; border-radius: 5px; border: 2px solid #ddd;"></button>
                </div>
            </div>
            
            <div>
                <label style="font-weight: bold;">Размер: <span id="size-value">5</span>px</label>
                <input type="range" id="brush-size" min="1" max="30" value="5" style="width: 150px; margin-left: 10px;">
            </div>
            
            <button class="btn btn-danger" id="btn-clear">🗑️ Очистить</button>
        </div>
        
        <canvas id="drawing-canvas" width="800" height="400" style="width: 100%; max-width: 100%;"></canvas>
        
        <div class="lesson-hint">
            💡 <strong>Подсказка:</strong> Используй события mousedown, mousemove и mouseup. 
            На mousemove рисуй линию от предыдущей позиции до текущей.
        </div>
    `;
}

function getLesson4Code() {
    return `// УРОК 4: РИСОВАЛКА

let isDrawing = false;
let currentColor = '#000000';
let currentSize = 5;
let canvas = document.getElementById('drawing-canvas');
let ctx = canvas.getContext('2d');
let lastX = 0;
let lastY = 0;

function startDrawing(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    lastX = e.clientX - rect.left;
    lastY = e.clientY - rect.top;
}

function draw(e) {
    if (!isDrawing) return;
    
    const rect = canvas.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(currentX, currentY);
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = currentSize;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    lastX = currentX;
    lastY = currentY;
}

function stopDrawing() {
    isDrawing = false;
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}`;
}

// ============================================
// УРОК 5: ГЕНЕРАТОР СЛУЧАЙНЫХ ЧИСЕЛ
// ============================================

function createLesson5HTML() {
    return `
        <h2 class="lesson-title">🎲 Урок 5: Генератор случайных чисел</h2>
        <p class="lesson-description">
            Создай генератор, который может создавать случайные числа в любом диапазоне 
            с нужной тебе точностью (целые или с дробной частью).
        </p>
        
        <div style="background: #f9f9f9; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                <div>
                    <label style="font-weight: bold; display: block; margin-bottom: 8px;">От:</label>
                    <input type="number" id="min-value" value="1" style="width: 100%; padding: 10px;">
                </div>
                <div>
                    <label style="font-weight: bold; display: block; margin-bottom: 8px;">До:</label>
                    <input type="number" id="max-value" value="100" style="width: 100%; padding: 10px;">
                </div>
            </div>
            
            <div>
                <label style="font-weight: bold; display: block; margin-bottom: 8px;">Точность:</label>
                <select id="precision" style="width: 100%; padding: 10px;">
                    <option value="0">Целые числа (10, 25, 99)</option>
                    <option value="1">1 знак после запятой (10.5, 25.3)</option>
                    <option value="2">2 знака после запятой (10.50, 25.33)</option>
                    <option value="3">3 знака после запятой</option>
                </select>
            </div>
        </div>
        
        <div style="display: flex; gap: 10px; margin-bottom: 20px;">
            <button class="btn btn-primary" id="btn-generate-one" style="flex: 1;">Генерировать 1 число</button>
            <button class="btn btn-info" id="btn-generate-ten" style="flex: 1;">Генерировать 10 чисел</button>
        </div>
        
        <div class="display" id="result-display" style="min-height: 60px; display: flex; align-items: center; justify-content: center;">
            Нажми кнопку выше
        </div>
        
        <div id="results-table" style="margin-top: 20px;"></div>
        
        <div class="lesson-hint">
            💡 <strong>Подсказка:</strong> Используй Math.random() для генерации чисел между 0 и 1, 
            затем масштабируй диапазон. Для дробных чисел используй toFixed().
        </div>
    `;
}

function getLesson5Code() {
    return `// УРОК 5: ГЕНЕРАТОР СЛУЧАЙНЫХ ЧИСЕЛ

function generateOne() {
    const min = parseFloat(document.getElementById('min-value').value);
    const max = parseFloat(document.getElementById('max-value').value);
    const decimals = parseInt(document.getElementById('precision').value);
    
    const number = generateRandomNumber(min, max, decimals);
    document.getElementById('result-display').textContent = number;
}

function generateTen() {
    const min = parseFloat(document.getElementById('min-value').value);
    const max = parseFloat(document.getElementById('max-value').value);
    const decimals = parseInt(document.getElementById('precision').value);
    
    let html = '<table style="width: 100%;"><tr><th style="padding: 10px;">№</th><th style="padding: 10px;">Число</th></tr>';
    for (let i = 1; i <= 10; i++) {
        const number = generateRandomNumber(min, max, decimals);
        html += '<tr><td style="padding: 10px;">' + i + '</td><td style="padding: 10px;">' + number + '</td></tr>';
    }
    html += '</table>';
    document.getElementById('results-table').innerHTML = html;
}

function generateRandomNumber(min, max, decimals) {
    const random = Math.random() * (max - min) + min;
    return parseFloat(random.toFixed(decimals));
}`;
}

// ============================================
// УРОК 6: ОБРАБОТКА ФОРМ
// ============================================

function createLesson6HTML() {
    return `
        <h2 class="lesson-title">📋 Урок 6: Обработка форм</h2>
        <p class="lesson-description">
            Научись проверять (валидировать) данные, которые вводит пользователь. 
            Убедись, что имя непустое, email содержит @, возраст разумный и т.д.
        </p>
        
        <form id="user-form" style="background: #f9f9f9; padding: 20px; border-radius: 10px;">
            <div style="margin-bottom: 15px;">
                <label style="font-weight: bold; display: block; margin-bottom: 8px;">Имя (минимум 2 символа):</label>
                <input type="text" id="form-name" placeholder="Введи своё имя..." style="width: 100%; padding: 10px;">
                <div class="error-message" id="error-name"></div>
            </div>
            
            <div style="margin-bottom: 15px;">
                <label style="font-weight: bold; display: block; margin-bottom: 8px;">Email:</label>
                <input type="email" id="form-email" placeholder="твой@email.com" style="width: 100%; padding: 10px;">
                <div class="error-message" id="error-email"></div>
            </div>
            
            <div style="margin-bottom: 15px;">
                <label style="font-weight: bold; display: block; margin-bottom: 8px;">Возраст (10-120):</label>
                <input type="number" id="form-age" placeholder="Введи возраст..." min="10" max="120" style="width: 100%; padding: 10px;">
                <div class="error-message" id="error-age"></div>
            </div>
            
            <div style="margin-bottom: 15px;">
                <label style="font-weight: bold; display: block; margin-bottom: 8px;">Город:</label>
                <select id="form-city" style="width: 100%; padding: 10px;">
                    <option value="">-- Выбери город --</option>
                    <option value="Sofia">София</option>
                    <option value="Plovdiv">Пловдив</option>
                    <option value="Varna">Варна</option>
                    <option value="Burgas">Бургас</option>
                    <option value="Other">Другой город</option>
                </select>
                <div class="error-message" id="error-city"></div>
            </div>
            
            <div style="margin-bottom: 15px;">
                <input type="checkbox" id="form-agree"> 
                <label for="form-agree" style="margin-left: 8px;">Я согласен(а) на обработку данных</label>
                <div class="error-message" id="error-agree"></div>
            </div>
            
            <button type="submit" class="btn btn-primary" style="width: 100%; padding: 12px; font-weight: bold;">Отправить форму</button>
        </form>
        
        <div id="success-message" style="display: none; margin-top: 20px; padding: 20px; background: #d4edda; border: 2px solid #28a745; border-radius: 10px; color: #155724; font-weight: bold;">
            ✅ Форма успешно отправлена! Данные пользователя:
            <div id="form-data" style="margin-top: 10px; font-weight: normal;"></div>
        </div>
        
        <div class="lesson-hint">
            💡 <strong>Подсказка:</strong> Проверяй каждое поле перед отправкой. 
            Показывай сообщение об ошибке под полем, если данные неправильные.
        </div>
    `;
}

function getLesson6Code() {
    return `// УРОК 6: ОБРАБОТКА ФОРМ

function submitForm(e) {
    e.preventDefault();
    clearErrors();
    
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const age = document.getElementById('form-age').value;
    const city = document.getElementById('form-city').value;
    const agreed = document.getElementById('form-agree').checked;
    
    let isValid = true;
    
    if (!validateName(name)) {
        showError('name', 'Имя должно быть не менее 2 символов');
        isValid = false;
    }
    
    if (!validateEmail(email)) {
        showError('email', 'Email должен содержать @');
        isValid = false;
    }
    
    if (!validateAge(age)) {
        showError('age', 'Возраст должен быть от 10 до 120');
        isValid = false;
    }
    
    if (!validateCity(city)) {
        showError('city', 'Пожалуйста, выбери город');
        isValid = false;
    }
    
    if (!validateAgreement(agreed)) {
        showError('agree', 'Ты должен согласиться');
        isValid = false;
    }
    
    if (isValid) {
        const data = 'Имя: ' + name + '<br>Email: ' + email + '<br>Возраст: ' + age + '<br>Город: ' + city;
        document.getElementById('form-data').innerHTML = data;
        document.getElementById('success-message').style.display = 'block';
    }
}

function validateName(name) {
    return name && name.length >= 2;
}

function validateEmail(email) {
    return email && email.includes('@');
}

function validateAge(age) {
    const ageNum = parseInt(age);
    return age && ageNum >= 10 && ageNum <= 120;
}

function validateCity(city) {
    return city !== '';
}

function validateAgreement(agreed) {
    return agreed === true;
}

function showError(fieldId, message) {
    const errorElement = document.getElementById('error-' + fieldId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.style.display = 'none';
    });
    document.getElementById('success-message').style.display = 'none';
}`;
}

// ============================================
// УРОК 7: ИГРА ANGRY BIRDS (СВИНКА И АПЕЛЬСИНЫ)
// ============================================

function createLesson7HTML() {
    return `
        <h2 class="lesson-title">🐷🍊 Урок 7: Игра "Собери апельсины"</h2>
        <p class="lesson-description">
            Помоги свинке собрать апельсины! Кликай мышкой, чтобы переместить свинку к апельсинкам. 
            За каждый собранный апельсин ты получаешь 5 очков. 
            Если свинка не соберёт апельсин вовремя, она теряет одну жизнь.
        </p>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; margin-bottom: 15px; font-weight: bold; font-size: 16px;">
            <div style="background: #fff3cd; padding: 12px; border-radius: 5px; text-align: center;">
                ⭐ Очки: <span id="score">0</span>
            </div>
            <div style="background: #cfe2ff; padding: 12px; border-radius: 5px; text-align: center;">
                ❤️ Жизни: <span id="lives">3</span>
            </div>
            <div style="background: #e2e3e5; padding: 12px; border-radius: 5px; text-align: center;">
                🎚️ Уровень: <span id="level">1</span>
            </div>
        </div>
        
        <div id="game-container" style="position: relative; width: 100%; height: 400px; background: linear-gradient(to bottom, #87ceeb, #90ee90); border: 3px solid #667eea; border-radius: 10px; overflow: hidden; cursor: crosshair; margin-bottom: 15px;">
            <div id="pig" style="position: absolute; bottom: 30px; left: 50%; transform: translateX(-50%); font-size: 40px; user-select: none;">🐷</div>
        </div>
        
        <div style="display: flex; gap: 10px;">
            <button class="btn btn-success" id="btn-start-game" style="flex: 1; padding: 12px; font-weight: bold;">🎮 Начать игру</button>
            <button class="btn btn-primary" id="btn-next-level" style="flex: 1; padding: 12px; font-weight: bold; display: none;">⬆️ Следующий уровень</button>
            <button class="btn btn-secondary" id="btn-reset-game" style="flex: 1; padding: 12px; font-weight: bold;">🔄 Новая игра</button>
        </div>
        
        <h4 style="margin-top: 25px; margin-bottom: 15px;">🏆 Таблица лидеров</h4>
        <div id="leaderboard" style="background: #f9f9f9; padding: 15px; border-radius: 10px; border: 2px solid #ddd;">
            <table style="width: 100%; text-align: left;">
                <thead>
                    <tr style="border-bottom: 2px solid #ddd;">
                        <th style="padding: 10px;">Место</th>
                        <th style="padding: 10px;">Имя</th>
                        <th style="padding: 10px;">Очки</th>
                        <th style="padding: 10px;">Уровень</th>
                    </tr>
                </thead>
                <tbody id="leaderboard-body">
                    <tr><td colspan="4" style="padding: 10px; text-align: center; color: #999;">Пока нет результатов</td></tr>
                </tbody>
            </table>
        </div>
        
        <div class="lesson-hint">
            💡 <strong>Подсказка:</strong> Используй координаты мыши (e.clientX, e.clientY), чтобы переместить свинку. 
            Проверяй расстояние между свинкой и апельсинами. Используй setTimeout для появления новых апельсинов.
        </div>
    `;
}

function getLesson7Code() {
    return `// УРОК 7: ИГРА ANGRY BIRDS (УПРОЩЁННО)

let gameState = {
    score: 0,
    lives: 3,
    level: 1,
    isPlaying: false,
    oranges: [],
    pigX: 0,
    pigY: 0
};

let spawnTimer = null;

function startGame() {
    gameState.isPlaying = true;
    gameState.score = 0;
    gameState.lives = 3;
    document.getElementById('score').textContent = '0';
    document.getElementById('lives').textContent = '3';
    document.getElementById('btn-start-game').style.display = 'none';
    document.getElementById('btn-next-level').style.display = 'inline-block';
    
    spawnTimer = setInterval(createOrange, 2000);
}

function movePig(e) {
    const container = document.getElementById('game-container');
    const rect = container.getBoundingClientRect();
    const pig = document.getElementById('pig');
    
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    
    gameState.pigX = x;
    gameState.pigY = y;
    
    pig.style.left = x + 'px';
    pig.style.top = y + 'px';
    
    checkCollision();
}

function createOrange() {
    if (!gameState.isPlaying) return;
    
    const container = document.getElementById('game-container');
    const orange = document.createElement('div');
    const orangeId = 'orange-' + Date.now();
    
    orange.id = orangeId;
    orange.textContent = '🍊';
    orange.style.position = 'absolute';
    orange.style.fontSize = '24px';
    orange.style.left = Math.random() * (container.offsetWidth - 30) + 'px';
    orange.style.top = Math.random() * (container.offsetHeight - 30) + 'px';
    
    container.appendChild(orange);
    gameState.oranges.push({ id: orangeId, element: orange });
    
    setTimeout(() => {
        if (document.getElementById(orangeId)) {
            document.getElementById(orangeId).remove();
            gameState.oranges = gameState.oranges.filter(o => o.id !== orangeId);
            gameState.lives--;
            document.getElementById('lives').textContent = gameState.lives;
            if (gameState.lives <= 0) gameState.isPlaying = false;
        }
    }, 5000);
}

function checkCollision() {
    gameState.oranges.forEach(orange => {
        const orangeEl = orange.element;
        const orangeX = parseInt(orangeEl.style.left);
        const orangeY = parseInt(orangeEl.style.top);
        
        const dx = gameState.pigX - orangeX;
        const dy = gameState.pigY - orangeY;
        const distance = Math.hypot(dx, dy);
        
        if (distance < 50) {
            collectOrange(orange.id);
        }
    });
}

function collectOrange(orangeId) {
    gameState.score += 5;
    document.getElementById('score').textContent = gameState.score;
    document.getElementById(orangeId).remove();
    gameState.oranges = gameState.oranges.filter(o => o.id !== orangeId);
}`;
}
