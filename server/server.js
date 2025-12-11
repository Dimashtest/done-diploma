const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { initDatabase } = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const gymRoutes = require('./routes/gymRoutes');
const postRoutes = require('./routes/postRoutes');
const partnerRoutes = require('./routes/partnerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const chatRoutes = require('./routes/chatRoutes');
const subscriptionRoutes = require('./routes/subscriptionRoutes');

const app = express();

// MIDDLEWARE
app.use(cors({
    origin: true, 
    credentials: true, 
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// исправление для path-to-regexp в новых версиях Express (для обработки OPTIONS)
app.options(/(.*)/, cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api', authRoutes);           // регистрация, логин, сброс пароля
app.use('/api/user', userRoutes);      // профиль, аватар, подписка юзера
app.use('/api/gyms', gymRoutes);       // залы (получение, создание, запись)
app.use('/api/posts', postRoutes);     // сообщество
app.use('/api/partners', partnerRoutes); // заявки на партнерство (публичные)
app.use('/api/admin', adminRoutes);    // админ-панель (все функции)
app.use('/api/chat', chatRoutes);      // AI чат
app.use('/api/subscriptions', subscriptionRoutes); // список тарифов

const PORT = process.env.PORT || 3000;

async function start() {
    if (initDatabase) {
        await initDatabase();
    }
    app.listen(PORT, () => {
        console.log(`🚀 Сервер запущен на порту ${PORT}`);
    });
}

start();