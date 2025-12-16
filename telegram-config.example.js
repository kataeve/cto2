/**
 * Telegram Bot Configuration
 * 
 * Инструкция по настройке:
 * 
 * 1. Создайте Telegram бота через @BotFather:
 *    - Откройте Telegram и найдите @BotFather
 *    - Отправьте команду /newbot
 *    - Следуйте инструкциям и получите BOT_TOKEN
 * 
 * 2. Получите CHAT_ID:
 *    - Отправьте любое сообщение вашему боту
 *    - Откройте в браузере: https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates
 *    - Найдите "chat":{"id": ВАШЕ_ЧИСЛО} - это и есть CHAT_ID
 * 
 * 3. Скопируйте этот файл в telegram-config.js и замените значения ниже
 */

// Замените значения ниже на ваши реальные данные
const TELEGRAM_CONFIG = {
    BOT_TOKEN: 'YOUR_BOT_TOKEN_HERE',
    CHAT_ID: 'YOUR_CHAT_ID_HERE'
};

// Экспортируем конфигурацию (для модульных систем)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TELEGRAM_CONFIG;
}
