// ============================================
// MAIN.JS - Управление навигацией и содержимым уроков
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация навигации
    initializeNavigation();
    
    // Загрузка первого урока
    loadLesson(1);

    // Инициализация режима преподавателя
    initializeTeacherMode();
});

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const lessonNum = this.getAttribute('data-lesson');
            
            // Удалить класс active со всех кнопок
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Добавить класс active текущей кнопке
            this.classList.add('active');
            
            // Загрузить урок
            loadLesson(parseInt(lessonNum));
        });
    });
}

function initializeTeacherMode() {
    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey && event.key === 't') {
            const codePanel = document.getElementById('code-panel');
            if (codePanel.style.display === 'none') {
                codePanel.style.display = 'block';
            } else {
                codePanel.style.display = 'none';
            }
        }
    });
}

function loadLesson(lessonNum) {
    // Скрыть все вкладки
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Показать нужную вкладку
    const activeTab = document.getElementById(`tab-${lessonNum}`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Загрузить содержимое урока
    loadLessonContent(lessonNum);
    
    // Загрузить код урока
    loadLessonCode(lessonNum);
}

function loadLessonContent(lessonNum) {
    const contentMap = {
        1: createLesson1HTML,
        2: createLesson2HTML,
        3: createLesson3HTML,
        4: createLesson4HTML,
        5: createLesson5HTML,
        6: createLesson6HTML,
        7: createLesson7HTML
    };
    
    const createHTML = contentMap[lessonNum];
    if (createHTML) {
        document.getElementById(`tab-${lessonNum}`).innerHTML = createHTML();
        
        // Инициализировать слушатели события для этого урока
        if (lessonNum === 1) initLesson1();
        else if (lessonNum === 2) initLesson2();
        else if (lessonNum === 3) initLesson3();
        else if (lessonNum === 4) initLesson4();
        else if (lessonNum === 5) initLesson5();
        else if (lessonNum === 6) initLesson6();
        else if (lessonNum === 7) initLesson7();
    }
}

function loadLessonCode(lessonNum) {
    const codeMap = {
        1: getLesson1Code,
        2: getLesson2Code,
        3: getLesson3Code,
        4: getLesson4Code,
        5: getLesson5Code,
        6: getLesson6Code,
        7: getLesson7Code
    };
    
    const getCode = codeMap[lessonNum];
    if (getCode) {
        document.getElementById('code-pre').textContent = getCode();
    }
}

// ============================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ============================================

function markLessonComplete(lessonNum) {
    const badge = document.getElementById(`badge-${lessonNum}`);
    if (badge) {
        badge.textContent = '✅';
        badge.classList.remove('bg-warning');
        badge.classList.add('bg-success');
    }
}

function showError(message) {
    console.error(message);
}
