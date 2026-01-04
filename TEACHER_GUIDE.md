# 📚 СПРАВОЧНИК ПРЕПОДАВАТЕЛЯ
## Интерактивный учебник JavaScript для детей

---

## 🎯 КАК ИСПОЛЬЗОВАТЬ ЭТОТ ДОКУМЕНТ

Этот документ содержит готовые решения для всех 7 уроков. Используй его для:
1. **Быстрой подсказки ученику** - если он застрял
2. **Проверки решения** - сравни с готовым ответом
3. **Адаптации сложности** - если задание слишком трудное

---

# УРОК 1: СЧЁТЧИК ⏱️

## Описание задачи
Ученик должен создать счётчик, который может:
- Увеличиваться на 1 (кнопка "Плюс")
- Уменьшаться на 1 (кнопка "Минус")
- Обнуляться (кнопка "Обнулить")

## Функции для заполнения

### 1. incrementCounter()
```javascript
function incrementCounter() {
    counterValue = counterValue + 1;
    updateDisplay();
    // или короче: counterValue++;
}
```

### 2. decrementCounter()
```javascript
function decrementCounter() {
    counterValue = counterValue - 1;
    updateDisplay();
    // или короче: counterValue--;
}
```

### 3. resetCounter()
```javascript
function resetCounter() {
    counterValue = 0;
    updateDisplay();
}
```

### 4. updateDisplay()
```javascript
function updateDisplay() {
    const display = document.getElementById('counter-display');
    display.textContent = counterValue;
}
```

## Упрощённый вариант для детей помладше
Если ученик не может решить - предложи это:
```javascript
// Шаг 1: Увеличить
function incrementCounter() {
    counterValue++;
    // Теперь вызови функцию updateDisplay()
}

// Шаг 2: Обновить текст на странице
function updateDisplay() {
    // Найди элемент с id="counter-display"
    // Установи его текст равным counterValue
}
```

---

# УРОК 2: КАЛЬКУЛЯТОР 🧮

## Описание задачи
Создать простой калькулятор для 4 операций: +, −, ×, ÷

## Функции для заполнения

### 1. handleNumberClick(number)
```javascript
function handleNumberClick(number) {
    if (waitingForSecondNumber) {
        calculatorDisplay = number;
        waitingForSecondNumber = false;
    } else {
        calculatorDisplay = calculatorDisplay === '0' ? number : calculatorDisplay + number;
    }
    updateCalcDisplay();
}
```

**Объяснение:** 
- Если только что нажали операцию - новая цифра заменяет дисплей
- Иначе - добавляем цифру к существующему числу

### 2. handleOperationClick(op)
```javascript
function handleOperationClick(op) {
    firstNumber = parseFloat(calculatorDisplay);
    operation = op;  // '+', '−', '×' или '÷'
    waitingForSecondNumber = true;
}
```

**Объяснение:**
- Сохраняем первое число
- Запоминаем операцию
- Флаг говорит, что следующая цифра - второе число

### 3. handleEquals()
```javascript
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
```

### 4. addDecimalPoint()
```javascript
function addDecimalPoint() {
    if (!calculatorDisplay.includes('.')) {
        calculatorDisplay += '.';
        updateCalcDisplay();
    }
}
```

**Объяснение:** Проверяем, есть ли уже точка. Если нет - добавляем.

### 5. clearCalculator()
```javascript
function clearCalculator() {
    calculatorDisplay = '0';
    firstNumber = null;
    operation = null;
    waitingForSecondNumber = false;
    updateCalcDisplay();
}
```

---

# УРОК 3: УГАДАЙ ЧИСЛО 🎲

## Описание задачи
Компьютер загадывает число от 1 до 100. Ученик должен угадать, получая подсказки.

## Функции для заполнения

### 1. startNewGame()
```javascript
function startNewGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    document.getElementById('guess-input').value = '';
    document.getElementById('game-message').textContent = 'Введи число от 1 до 100';
    document.getElementById('attempts').textContent = '0';
}
```

**Объяснение:**
- Math.random() даёт число от 0 до 1
- Math.random() * 100 даёт 0 до 100
- Math.floor() округляет вниз
- +1 делает диапазон 1-100 (вместо 0-99)

### 2. checkGuess()
```javascript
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
}
```

## Упрощённая версия для начинающих
```javascript
function startNewGame() {
    // Генерируй число от 1 до 100 с помощью Math.random()
    secretNumber = ???
    attempts = 0;
    // Очисти текст в input
    // Покажи сообщение
}

function checkGuess() {
    // Получи число из input
    // Увеличь attempts на 1
    // Сравни guess с secretNumber
    // Покажи подсказку
}
```

---

# УРОК 4: РИСОВАЛКА 🎨

## Описание задачи
Ученик должен создать приложение для рисования на canvas с выбором цвета и размера кисти.

## Функции для заполнения

### 1. startDrawing(e)
```javascript
function startDrawing(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    lastX = e.clientX - rect.left;
    lastY = e.clientY - rect.top;
}
```

**Объяснение:**
- getBoundingClientRect() дает позицию элемента на странице
- Вычитаем это из координат мыши, чтобы получить позицию внутри canvas

### 2. draw(e)
```javascript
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
    ctx.lineCap = 'round';  // Скругленные концы линий
    ctx.stroke();
    
    lastX = currentX;
    lastY = currentY;
}
```

**Объяснение Canvas методов:**
- ctx.beginPath() - начинаем новый путь
- ctx.moveTo(x, y) - перемещаемся в точку (не рисуя)
- ctx.lineTo(x, y) - рисуем линию до этой точки
- ctx.strokeStyle - цвет линии
- ctx.lineWidth - толщина линии
- ctx.stroke() - выводим линию

### 3. stopDrawing()
```javascript
function stopDrawing() {
    isDrawing = false;
}
```

### 4. clearCanvas()
```javascript
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
```

---

# УРОК 5: ГЕНЕРАТОР СЛУЧАЙНЫХ ЧИСЕЛ 🎰

## Описание задачи
Генерировать случайные числа в заданном диапазоне с нужной точностью.

## Функции для заполнения

### 1. generateOne()
```javascript
function generateOne() {
    const min = parseFloat(document.getElementById('min-value').value);
    const max = parseFloat(document.getElementById('max-value').value);
    const decimals = parseInt(document.getElementById('precision').value);
    
    const number = generateRandomNumber(min, max, decimals);
    document.getElementById('result-display').textContent = number;
}
```

### 2. generateTen()
```javascript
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
```

### 3. generateRandomNumber(min, max, decimals)
```javascript
function generateRandomNumber(min, max, decimals) {
    const random = Math.random() * (max - min) + min;
    return parseFloat(random.toFixed(decimals));
}
```

**Объяснение:**
- Math.random() генерирует 0 ≤ x < 1
- Умножаем на (max - min), чтобы получить диапазон
- Прибавляем min, чтобы сдвинуть в нужный диапазон
- toFixed(decimals) округляет до нужного количества знаков

---

# УРОК 6: ОБРАБОТКА ФОРМ 📋

## Описание задачи
Проверить (валидировать) данные формы перед отправкой.

## Функции для заполнения

### 1. validateName(name)
```javascript
function validateName(name) {
    return name && name.length >= 2;
}
```

### 2. validateEmail(email)
```javascript
function validateEmail(email) {
    return email && email.includes('@');
}
```

### 3. validateAge(age)
```javascript
function validateAge(age) {
    const ageNum = parseInt(age);
    return age && ageNum >= 10 && ageNum <= 120;
}
```

### 4. validateCity(city)
```javascript
function validateCity(city) {
    return city !== '';
}
```

### 5. validateAgreement(agreed)
```javascript
function validateAgreement(agreed) {
    return agreed === true;
}
```

### 6. showError(fieldId, message)
```javascript
function showError(fieldId, message) {
    const errorElement = document.getElementById('error-' + fieldId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}
```

### 7. clearErrors()
```javascript
function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.style.display = 'none';
    });
    document.getElementById('success-message').style.display = 'none';
}
```

### 8. submitForm(e)
```javascript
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
```

---

# УРОК 7: ИГРА ANGRY BIRDS 🐷🍊

## Описание задачи
Помочь свинке собрать апельсины. За каждый апельсин +5 очков. 
Если апельсин исчезнет - жизнь минус 1.

## Основные функции

### 1. startGame()
```javascript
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
```

### 2. movePig(e)
```javascript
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
```

### 3. createOrange()
```javascript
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
    
    // Если апельсин не собрали за 5 секунд - минус жизнь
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
```

### 4. checkCollision()
```javascript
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
```

**Объяснение:** 
- Math.hypot(dx, dy) вычисляет расстояние между двумя точками по теореме Пифагора

### 5. collectOrange(orangeId)
```javascript
function collectOrange(orangeId) {
    gameState.score += 5;
    document.getElementById('score').textContent = gameState.score;
    document.getElementById(orangeId).remove();
    gameState.oranges = gameState.oranges.filter(o => o.id !== orangeId);
}
```

### 6. resetGame()
```javascript
function resetGame() {
    gameState.isPlaying = false;
    clearInterval(spawnTimer);
    
    // Очищаем все апельсины
    gameState.oranges.forEach(orange => {
        if (document.getElementById(orange.id)) {
            document.getElementById(orange.id).remove();
        }
    });
    
    gameState.oranges = [];
    gameState.level = 1;
    
    document.getElementById('btn-start-game').style.display = 'inline-block';
    document.getElementById('btn-next-level').style.display = 'none';
    document.getElementById('level').textContent = '1';
}
```

### 7. nextLevel()
```javascript
function nextLevel() {
    gameState.level++;
    gameState.lives = 3;
    
    clearInterval(spawnTimer);
    gameState.oranges.forEach(orange => {
        if (document.getElementById(orange.id)) {
            document.getElementById(orange.id).remove();
        }
    });
    gameState.oranges = [];
    
    document.getElementById('level').textContent = gameState.level;
    document.getElementById('lives').textContent = '3';
    
    // Апельсины появляются быстрее на каждом уровне
    const newInterval = Math.max(1000, 2000 - gameState.level * 200);
    spawnTimer = setInterval(createOrange, newInterval);
}
```

---

## 💡 СОВЕТЫ ДЛЯ ПРЕПОДАВАТЕЛЕЙ

### Если ученик не может решить:
1. Разбей задачу на меньшие части
2. Дай им написать только одну функцию за раз
3. Используй console.log() для отладки
4. Покажи, какие переменные уже созданы

### Когда ученик быстро справляется:
1. Добавь анимации (CSS transitions)
2. Сохрани результаты в localStorage
3. Добавь уровни сложности
4. Попроси переделать на ES6 синтаксис

### Типичные ошибки:
- Забывают вызвать updateDisplay() в счётчике
- Неправильно работают с координатами canvas
- Забывают preventDefault() в форме
- Не проверяют, существует ли элемент перед удалением

---

**Последнее обновление:** Январь 2026
**Версия:** 1.0
