const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';

// Только для авторизованных
exports.protect = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ message: 'Нет токена' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [decoded.id]);

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Пользователь не найден' });
        }

        req.user = rows[0];
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Неверный токен' });
    }
};

// Для гостей
exports.optionalProtect = async (req, res, next) => {
    try {
        let token;
        req.user = null;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (token) {
            const decoded = jwt.verify(token, JWT_SECRET);
            const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [decoded.id]);
            if (rows.length > 0) {
                req.user = rows[0]; // если токен валидный — это юзер
            }
        }
        next();
    } catch (error) {
        req.user = null; // если ошибка токена — считаем гостем
        next();
    }
};

// роли (Админ)
exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Нет прав' });
        }
        next();
    };
};