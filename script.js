
$(document).ready(function () {

    // =====================================
    // 1. JQUERY UI: АККОРДЕОН
    // =====================================

    if ($("#help-accordion").length) {

        $("#help-accordion").accordion({
            heightStyle: "content",
            collapsible: true,
            active: false,
            animate: 200
        });

    }


    // =====================================
    // 2. JQUERY UI: КАЛЕНДАРЬ DATEPICKER
    // =====================================

    // Настройка русского языка календаря
    $.datepicker.regional["ru"] = {
        closeText: "Закрыть",
        prevText: "Предыдущий",
        nextText: "Следующий",
        currentText: "Сегодня",
        monthNames: [
            "Январь", "Февраль", "Март", "Апрель",
            "Май", "Июнь", "Июль", "Август",
            "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
        ],
        monthNamesShort: [
            "Янв", "Фев", "Мар", "Апр", "Май", "Июн",
            "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"
        ],
        dayNames: [
            "воскресенье", "понедельник", "вторник",
            "среда", "четверг", "пятница", "суббота"
        ],
        dayNamesShort: [
            "вск", "пнд", "втр", "срд", "чтв", "птн", "сбт"
        ],
        dayNamesMin: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
        weekHeader: "Нед",
        dateFormat: "dd.mm.yy",
        firstDay: 1
    };

    $.datepicker.setDefaults($.datepicker.regional["ru"]);

    if ($("#visit-date").length) {

        $("#visit-date").datepicker({
            minDate: 0,
            dateFormat: "dd.mm.yy",

            onSelect: function (dateText) {

                $(".date-status")
                    .text("Вы выбрали дату посещения: " + dateText)
                    .addClass("date-selected");

            }
        });

    }


    // =====================================
    // 3. JQUERY: ОБРАБОТКА ФОРМ
    // =====================================

    $(".contact-form").on("submit", function (event) {

        // Отмена стандартной отправки формы
        event.preventDefault();

        const form = $(this);

        // Поиск полей формы
        const name = form.find("[name='name']").val().trim();
        const email = form.find("[name='email']").val().trim();
        const message = form.find("[name='message']").val().trim();

        // Поиск элемента для вывода сообщения
        const status = form.find(".form-status");

        // Проверка правильности заполнения
        if (
            name.length < 2 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            message.length < 5
        ) {

            status
                .text("Проверьте заполнение полей: имя, e-mail и сообщение.")
                .addClass("error");

            return;

        }

        // Если данные введены правильно
        status
            .removeClass("error")
            .text(
                "Спасибо, " + name +
                "! Данные проверены. Это демонстрационная форма учебного сайта."
            );

        // Очистка формы
        form[0].reset();

    });


    // =====================================
    // 4. JQUERY: ДОПОЛНИТЕЛЬНЫЙ ЭФФЕКТ
    // =====================================

    // При наведении на изображение
    // добавляется дополнительный CSS-класс

    $(".hero-image").on("mouseenter", function () {

        $(this).addClass("image-active");

    });

    $(".hero-image").on("mouseleave", function () {

        $(this).removeClass("image-active");

    });

});
