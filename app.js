// Получаем данные от Telegram WebApp
let tg = window.Telegram.WebApp;
tg.expand();

// Проверка роли (эмуляция)
let userRole = tg.initDataUnsafe.user?.id % 2 === 0 ? 'admin' : 'user'; // пример
if (userRole === 'admin') {
    document.getElementById('admin-section').style.display = 'block';
    document.getElementById('user-section').style.display = 'none';
}

// Отправка заявки
document.getElementById('send-btn')?.addEventListener('click', () => {
    let text = prompt("Введите текст заявки:");
    if (text) {
        alert("Заявка отправлена через бота!");
        // Здесь будет запрос на backend для записи в SQLite
    }
});
