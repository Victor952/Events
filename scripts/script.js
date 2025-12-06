const filterItems = document.querySelectorAll('.events-filter li');
const eventItems = document.querySelectorAll('.event');
const eventsContent = document.getElementById('events-content');
filterItems.forEach((item) => {
  item.onclick = () => {
    const filterText = item.textContent.trim().toLowerCase();

    // Если нажали на "Все мероприятия"
    if (filterText === 'все мероприятия') {
      // Снимаем активность со всех остальных кнопок
      filterItems.forEach((el) => {
        if (el !== item) {
          el.classList.remove('active');
        }
      });
      // Активируем только "Все мероприятия"
      item.classList.add('active');

      // Показываем все мероприятия
      eventItems.forEach((event) => {
        event.style.display = 'flex';
      });
    }
    // Если нажали на любую другую категорию
    else {
      // Снимаем активность с кнопки "Все мероприятия"
      const allEventsItem = document.querySelector('.events-filter li:first-child');
      if (allEventsItem && allEventsItem !== item) {
        allEventsItem.classList.remove('active');
      }

      // Переключаем активность нажатой кнопки
      item.classList.toggle('active');

      // Получаем все активные категории (кроме "Все мероприятия")
      const activeFilters = Array.from(filterItems)
        .filter(li => li.classList.contains('active') && li !== allEventsItem)
        .map(li => li.textContent.trim().toLowerCase());

      // Если нет активных фильтров, показываем все
      if (activeFilters.length === 0) {
        eventItems.forEach((event) => {
          event.style.display = 'flex';
        });
        // Активируем кнопку "Все мероприятия"
        if (allEventsItem) {
          allEventsItem.classList.add('active');
        }
      } else {
        // Фильтруем по активным категориям
        eventItems.forEach((event) => {
          const eventCategory = event.querySelector('h6').textContent.toLowerCase();

          // Проверяем, соответствует ли категория мероприятия хотя бы одной активной категории
          const isVisible = activeFilters.some(filter =>
            eventCategory.includes(filter)
          );

          event.style.display = isVisible ? 'flex' : 'none';
        });
      }
    }

    eventsContent.scrollIntoView({ behavior: 'instant' });
  };
});
const eventField = document.getElementById('event');
const nameField = document.getElementById('name');
const phoneField = document.getElementById('phone');
const orderSection = document.getElementById('order');

// Добавляем обработчики для кнопок "Записаться" во всех мероприятиях
eventItems.forEach((event) => {
  const signupButton = event.querySelector('.button.white-button');
  if (signupButton) {
    signupButton.addEventListener('click', (e) => {

      // Получаем название мероприятия из заголовка h4
      const eventTitle = event.querySelector('h4').textContent;

      // Подставляем название мероприятия в поле ввода
      eventField.value = eventTitle;
    });
  }
});
document.getElementById('order-action').addEventListener('click', function () {
  const fields = [eventField, nameField, phoneField];
  let hasError = false;
  fields.forEach((field) => {
    const value = field.value.trim();
    if (field === phoneField) {
      if (value === '' || value.length < 10) {
        field.style.borderColor = 'red';
        hasError = true;
      } else {
        field.style.borderColor = 'white';
      }
    } else {
      if (value === '') {
        field.style.borderColor = 'red';
        hasError = true;
      } else {
        field.style.borderColor = 'white';
      }
    }
  });
  if (!hasError) {
    alert('Спасибо за заявку! Мы скоро с вами свяжемся');
    fields.forEach((field) => {
      field.value = '';
      field.style.borderColor = 'white';
    });
  }
});
