// Ждем, пока страница загрузится
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // ОБРАБОТЧИК КНОПОК "ПОДРОБНЕЕ"
    // ==========================================
    const detailsButtons = document.querySelectorAll('.card-btn');

    // Проверяем, нашли ли мы кнопки (для отладки)
    console.log("Найдено кнопок Подробнее:", detailsButtons.length);

    detailsButtons.forEach(function (button) {
        button.addEventListener('click', function (event) {
            // Отменяем стандартный переход по ссылке
            event.preventDefault();

            // Находим карточку, в которой находится эта кнопка
            const card = this.closest('.card');
            // Ищем в карточке заголовок (h3)
            const title = card.querySelector('h3').textContent;

            // Показываем красивое окошко
            alert(`Вы открыли подробности достижения:\n"${title}"`);
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {

    // --- КОД ДЛЯ БУРГЕРА ---
    const burger = document.getElementById('burger');
    const navMenu = document.getElementById('navMenu');

    if (burger) {
        burger.addEventListener('click', function () {
            // Добавляем/убираем класс active
            burger.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Выводим в консоль для проверки (нажми F12 -> Console)
            console.log("Клик по бургеру сработал!");
        });
    }

   
});