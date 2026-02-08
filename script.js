document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Убираем активный класс у всех кнопок и панелей
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabPanels.forEach(panel => panel.classList.remove('active'));

      // Добавляем активный класс к нажатой кнопке
      button.classList.add('active');

      // Показываем соответствующую панель
      const targetTab = button.getAttribute('data-tab');
      document.getElementById(targetTab).classList.add('active');
    });
  });
});