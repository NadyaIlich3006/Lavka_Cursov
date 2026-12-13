document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".buttons_filters [data-filter]");
    const cards = document.querySelectorAll(".cartochki .card");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedCategory = button.dataset.filter;
            const isAlreadyActive =
                button.getAttribute("aria-pressed") === "true";

            // Сначала сбрасываем состояние всех кнопок
            buttons.forEach((item) => {
                item.setAttribute("aria-pressed", "false");
                item.classList.remove("is-active");
            });

            // Если повторно нажали на активную категорию — показываем все курсы
            cards.forEach((card) => {
                const categories = card.dataset.category.split(" ");
                card.hidden =
                    !isAlreadyActive &&
                    !categories.includes(selectedCategory);
                    card.style.display = card.hidden ? "none" : "";
            });

            if (!isAlreadyActive) {
                button.setAttribute("aria-pressed", "true");
                button.classList.add("is-active");
            }
        });
    });
});