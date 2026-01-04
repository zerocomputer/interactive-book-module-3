// ============================================
// LESSON 6: ОБРАБОТКА ФОРМ (FORM VALIDATION)
// ============================================

function initLesson6() {
    const form = document.getElementById('user-form');
    form.addEventListener('submit', submitForm);
}

function submitForm(e) {
    // TODO: Напиши код, который:
    // 1. Предотвращает отправку формы (e.preventDefault())
    // 2. Очищает все ошибки (вызови clearErrors())
    // 3. Проверяет каждое поле (validateName, validateEmail и т.д.)
    // 4. Если все валидно - показывает успех
    // 5. Если ошибки - показывает их
}

function validateName(name) {
    // TODO: Напиши код, который проверяет:
    // 1. Имя не пусто
    // 2. Имя содержит минимум 2 символа
    // Верни true если всё ОК, false если ошибка
}

function validateEmail(email) {
    // TODO: Напиши код, который проверяет:
    // 1. Email не пусто
    // 2. Email содержит символ '@'
    // Верни true если всё ОК, false если ошибка
}

function validateAge(age) {
    // TODO: Напиши код, который проверяет:
    // 1. Age не пусто
    // 2. Age >= 10 и Age <= 120
    // Верни true если всё ОК, false если ошибка
}

function validateCity(city) {
    // TODO: Напиши код, который проверяет:
    // 1. Город выбран (не пусто)
    // Верни true если всё ОК, false если ошибка
}

function validateAgreement(agreed) {
    // TODO: Напиши код, который проверяет:
    // 1. Чекбокс отмечен
    // Верни true если всё ОК, false если ошибка
}

function showError(fieldId, message) {
    // TODO: Напиши код, который:
    // 1. Находит элемент с id="error-[fieldId]"
    // 2. Устанавливает текст ошибки
    // 3. Показывает элемент (display = 'block')
}

function clearErrors() {
    // TODO: Напиши код, который:
    // 1. Находит все элементы с классом 'error-message'
    // 2. Скрывает их (display = 'none')
}
