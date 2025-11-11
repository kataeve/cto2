# Руководство для разработчика

## Начало работы

### Структура проекта

```
.
├── index.html              # Главный файл (основная разметка)
├── css/
│   └── styles.css         # Все стили (адаптивные)
├── js/
│   └── script.js          # Весь JavaScript (ванилла)
├── images/                # Изображения (800x800 JPG)
├── README.md              # Документация пользователя
├── package.json           # Метаинформация проекта
└── .gitignore            # Git правила
```

## Локальное тестирование

### Способ 1: Python (рекомендуется)
```bash
python3 -m http.server 8000
# или для Python 2
python -m SimpleHTTPServer 8000
```

### Способ 2: Встроенный скрипт
```bash
bash server.sh
```

### Способ 3: PHP
```bash
php -S localhost:8000
```

Откройте `http://localhost:8000` в браузере.

## Редактирование контента

### Обновление текстов
1. Откройте `index.html`
2. Найдите нужный текст
3. Замените на свой контент

### Обновление контактов
Найдите и замените:
- `+79991234567` → ваш телефон
- `hello@design.ru` → ваш email

### Обновление проектов портфолио
1. В `index.html` найдите `<div class="portfolio-item">`
2. Замените текст в `<h3>` и `<p>`
3. В `js/script.js` найдите `const projectData = {}`
4. Обновите описание для каждого проекта (projectId: 1-8)

### Обновление изображений
1. Замените файлы в папке `images/`:
   - `designer.jpg` - фото дизайнера
   - `project-1.jpg` до `project-8.jpg` - проекты
2. Сохраняйте имена файлов и оптимизируйте размеры

## Стилизация

### Основные переменные CSS
В `css/styles.css` в `:root {}`:
- `--color-primary: #2c2c2c` - темный цвет
- `--color-secondary: #c9a961` - акцентный (золотой)
- `--color-light: #f5f5f5` - светлый фон
- `--color-white: #ffffff` - белый

Все цвета определены как переменные - легко менять.

### Адаптивность

Media queries:
- `@media (max-width: 1024px)` - планшеты
- `@media (max-width: 768px)` - мобильные горизонтально
- `@media (max-width: 480px)` - мобильные вертикально

## JavaScript функции

### Основные функции

```javascript
// Открыть модальное окно проекта
openModal(projectId);

// Закрыть модальное окно
closeModal();

// Валидация и отправка формы
validateForm();
```

### События

- **Гамбургер-меню**: кликнуть на элемент `.hamburger`
- **Фильтрация портфолио**: нажать на `.filter-btn`
- **Просмотр проекта**: нажать кнопку "Просмотреть"
- **Отправка формы**: заполнить и нажать "Отправить"

## Расширение функциональности

### Добавление нового проекта

1. В `index.html` добавьте элемент в `.portfolio-grid`:
```html
<div class="portfolio-item" data-category="apartment">
    <img src="images/project-9.jpg" alt="Название проекта" loading="lazy">
    <div class="portfolio-overlay">
        <h3>Название</h3>
        <p>Категория</p>
        <button class="view-btn" onclick="openModal(9)">Просмотреть</button>
    </div>
</div>
```

2. В `js/script.js` добавьте данные:
```javascript
9: {
    title: 'Название проекта',
    category: 'Категория • Город',
    description: 'Описание проекта...'
}
```

### Добавление формы обратной связи на сервер

В `js/script.js` функция `showSuccessMessage()` должна отправить данные:

```javascript
fetch('/api/contact', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    })
})
.then(response => response.json())
.then(data => {
    // Показать успешное сообщение
    showSuccessMessage();
})
.catch(error => console.error('Error:', error));
```

### Интеграция с Google Maps

Текущая карта использует iframe. Для интерактивной карты:

1. Получите API ключ от Google
2. Замените в `js/script.js`:

```javascript
// Инициализация Google Maps
const map = new google.maps.Map(document.getElementById('map'), {
    zoom: 13,
    center: { lat: 45.0351, lng: 38.9750 } // Краснодар
});
```

## Оптимизация

### Изображения
- Сжимайте до максимум 50KB каждое (JPG)
- Используйте инструменты: TinyJPG, ImageOptim
- Сохраняйте соотношение сторон 1:1

### CSS
- Все стили в одном файле
- Используются переменные для поддерживаемости
- Media queries для адаптивности

### JavaScript
- Ванилла JS (без зависимостей)
- Минимизированный размер
- Оптимизированные селекторы

## SEO

- Используются семантические теги HTML5
- Meta теги для описания
- Правильная структура заголовков
- Alt теги для изображений
- Быстрая загрузка (900KB)

## Совместимость браузеров

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile браузеры (все современные)

## Полезные советы

1. **Плавное изменение цветов**: отредактируйте CSS переменные
2. **Изменение шрифтов**: обновите Google Fonts URL в `index.html`
3. **Новые иконки**: замените SVG в HTML (найдите `<svg>` теги)
4. **Добавление аналитики**: вставьте Google Analytics код перед `</body>`

## Проблемы и решения

### Изображения не загружаются
- Проверьте пути в HTML (должны быть `images/filename.jpg`)
- Убедитесь, что файлы есть в папке `images/`

### Форма не отправляется
- Это нормально - нужен backend для отправки
- Измените функцию `showSuccessMessage()` для интеграции с сервером

### Мобильное меню не работает
- Проверьте, что JavaScript загружен
- Откройте консоль браузера (F12) для ошибок

## Контакт и поддержка

Для вопросов:
- Email: hello@design.ru
- Телефон: +7 (999) 123-45-67
- Instagram: @designer

---

**Версия**: 1.0.0
**Последнее обновление**: 2024
