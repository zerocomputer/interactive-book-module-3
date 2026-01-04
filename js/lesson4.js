// ============================================
// LESSON 4: РИСОВАЛКА (DRAWING APP)
// ============================================

let isDrawing = false;
let currentColor = '#000000';
let currentSize = 5;
let canvas = null;
let ctx = null;
let lastX = 0;
let lastY = 0;

function initLesson4() {
    canvas = document.getElementById('drawing-canvas');
    ctx = canvas.getContext('2d');
    
    // Установить реальный размер canvas
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    // Слушатели для рисования
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Выбор цвета
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            currentColor = this.getAttribute('data-color');
        });
    });
    
    // Размер кисти
    document.getElementById('brush-size').addEventListener('input', function() {
        currentSize = this.value;
        document.getElementById('size-value').textContent = currentSize;
    });
    
    // Кнопка очистки
    document.getElementById('btn-clear').addEventListener('click', clearCanvas);
}

function startDrawing(e) {
    // TODO: Напиши код, который:
    // 1. Устанавливает isDrawing = true
    // 2. Сохраняет текущую позицию мыши в lastX и lastY
    //    Подсказка: e.clientX и e.clientY
    // 3. Учитывай позицию canvas на странице!
    //    Подсказка: const rect = canvas.getBoundingClientRect()
}

function draw(e) {
    // TODO: Напиши код, который:
    // 1. Проверяет, isDrawing === true
    // 2. Если да - рисует линию от (lastX, lastY) к текущей позиции
    //    Подсказка: ctx.beginPath()
    //    Подсказка: ctx.moveTo(lastX, lastY)
    //    Подсказка: ctx.lineTo(currentX, currentY)
    //    Подсказка: ctx.strokeStyle = currentColor
    //    Подсказка: ctx.lineWidth = currentSize
    //    Подсказка: ctx.stroke()
    // 3. Обновляет lastX и lastY на текущую позицию
}

function stopDrawing() {
    // TODO: Напиши код, который:
    // 1. Устанавливает isDrawing = false
}

function clearCanvas() {
    // TODO: Напиши код, который:
    // 1. Очищает весь canvas
    //    Подсказка: ctx.clearRect(0, 0, canvas.width, canvas.height)
}
