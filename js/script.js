
// Получаем модальное окно
const detailsModal = document.getElementById('detailsModal');

// Проверяем, существует ли модальное окно
if (detailsModal) {

    // Обработка открытия модального окна
    detailsModal.addEventListener('show.bs.modal', function (event) {

        // Получаем кнопку, по которой нажали
        const button = event.relatedTarget;

        // Получаем название и описание мероприятия
        const title = button.getAttribute('data-title');
        const description = button.getAttribute('data-description');

        // Изменяем содержимое модального окна
        document.getElementById('detailsModalLabel').textContent = title;

        document.getElementById('modalDescription').textContent = description;

    });

}


// Получаем все ссылки навигационного меню
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

// Перебираем ссылки меню
navLinks.forEach(function (link) {

    // Проверяем, ведёт ли ссылка на текущую страницу
    if (link.href === window.location.href) {

        // Добавляем активный класс
        link.classList.add('active');

    }

});


// Кнопка подтверждения в модальном окне
const confirmButton = document.querySelector('.modal-footer .btn-success');

if (confirmButton) {

    confirmButton.addEventListener('click', function () {

        // Закрываем модальное окно
        const modal = bootstrap.Modal.getInstance(detailsModal);

        if (modal) {
            modal.hide();
        }

    });

}

// Счётчик нажатий на кнопки "Подробнее"
let detailsCount = 0;

// Получаем все кнопки мероприятий
const detailsButtons = document.querySelectorAll(
    '.event-card button[data-bs-toggle="modal"]'
);

// Добавляем обработчик для каждой кнопки
detailsButtons.forEach(function (button) {

    button.addEventListener('click', function () {

        detailsCount++;

        console.log('Количество открытий информации: ' + detailsCount);

    });

});
