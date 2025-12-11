const mysql = require('mysql2');
require('dotenv').config();

// конфигурация базы данных
const config = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
};


if (process.env.DB_PASSWORD) {
    config.password = process.env.DB_PASSWORD;
}

// создаем пул соединений
const pool = mysql.createPool(config).promise();

async function initDatabase() {
    try {
        // проверка соединения
        const [connection] = await pool.query('SELECT 1 + 1 AS solution');
        console.log('✅ База данных: Успешное подключение к MySQL. (1 + 1 = 2)');

        // создание таблицы пользователей (users)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(255) NOT NULL UNIQUE,
                email VARCHAR(255) NOT NULL UNIQUE,
                password_hash VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('✅ Таблица "users" готова.');

        // создание таблицы истории чата (chat_history)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS chat_history (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT,
                role ENUM('user', 'model') NOT NULL,
                content TEXT NOT NULL,
                timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id)
                -- Если user_id NULL, то это гостевой (незарегистрированный) чат.
            );
        `);
        console.log('✅ База данных: Все таблицы успешно инициализированы.');

    } catch (err) {
        console.error('❌ Ошибка инициализации базы данных или создания таблиц:', err.message);
        console.error('Проверьте права доступа пользователя к созданию таблиц или существование базы данных.');
        process.exit(1); 
    }
}

module.exports = {
    pool,
    initDatabase,
};