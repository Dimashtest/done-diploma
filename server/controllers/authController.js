const { pool } = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer'); 
const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET || 'your_default_secret_key_if_env_is_missing';
const SALT_ROUNDS = 10;

// мэйл ру
const transporter = nodemailer.createTransport({
    host: 'smtp.mail.ru',
    port: 465,
    secure: true,
    auth: {
        user: 'mr.goodnes@mail.ru',
        pass: 'g93A4lei9wpeLqriGjl9'   
    }
});

// проверка токена 
exports.protect = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ success: false, message: 'Доступ запрещен: требуется аутентификация.' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
       
        const [rows] = await pool.query(
            'SELECT id, username, email, full_name, phone, avatar_url, subscription_expires_at, role FROM users WHERE id = ?', 
            [decoded.id]
        );

        if (rows.length === 0) {
            return res.status(401).json({ success: false, message: 'Пользователь не найден.' });
        }

        req.user = rows[0];
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Токен недействителен или просрочен.' });
    }
};

// опциональная защита (для чата)
exports.optionalProtect = async (req, res, next) => {
    try {
        let token;
        req.user = null;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (token) {
            const decoded = jwt.verify(token, JWT_SECRET);
            
            const [rows] = await pool.query(
                'SELECT id, username, email, full_name, phone, avatar_url, subscription_expires_at, role FROM users WHERE id = ?', 
                [decoded.id]
            );
            if (rows.length > 0) req.user = rows[0];
        }
        next();
    } catch (error) {
        req.user = null;
        next();
    }
};

// проверка роли
exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                success: false, 
                message: 'У вас нет прав для выполнения этого действия.' 
            });
        }
        next();
    };
};

const signToken = (id) => {
    return jwt.sign({ id }, JWT_SECRET, { expiresIn: '7d' });
};

exports.register = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password || password.length < 8) {
        return res.status(400).json({ 
            success: false, 
            message: 'Проверьте данные: пароль должен быть не менее 8 символов.' 
        });
    }

    try {
        const password_hash = await bcrypt.hash(password, SALT_ROUNDS);
        
        const sql = 'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)';
        const [result] = await pool.execute(sql, [username, email, password_hash]);
        const userId = result.insertId;
        const token = signToken(userId);

        const [newUserRows] = await pool.query(
            'SELECT id, username, email, full_name, phone, avatar_url, subscription_expires_at, role FROM users WHERE id = ?', 
            [userId]
        );

        res.status(201).json({
            success: true,
            token,
            user: newUserRows[0],
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ success: false, message: 'Пользователь уже существует.' });
        }
        res.status(500).json({ success: false, message: 'Ошибка сервера.' });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Введите email и пароль.' });
    }

    try {

        const [rows] = await pool.query(
            'SELECT id, username, email, password_hash, full_name, phone, avatar_url, subscription_expires_at, role FROM users WHERE email = ?', 
            [email]
        );

        if (rows.length === 0) {
            return res.status(401).json({ success: false, message: 'Неверный email или пароль.' });
        }

        const user = rows[0];
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Неверный email или пароль.' });
        }

        const token = signToken(user.id);
        
        // удаляем хеш пароля перед отправкой
        delete user.password_hash;

        res.status(200).json({
            success: true,
            token,
            user: user,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Ошибка сервера.' });
    }
};

exports.getMe = (req, res) => {
    res.status(200).json({ success: true, user: req.user });
};


exports.forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            return res.status(404).json({ message: 'Пользователь не найден' });
        }
        const user = users[0];

        const resetToken = crypto.randomBytes(32).toString('hex');
        const tokenExpires = new Date(Date.now() + 3600000); // 1 час

        await pool.query(
            'UPDATE users SET reset_token = ?, reset_token_expires = ? WHERE id = ?',
            [resetToken, tokenExpires, user.id]
        );

        const resetUrl = `http://localhost:5173/reset-password?token=${resetToken}`;

        console.log('------------------------------------------------');
        console.log('🔗 ССЫЛКА ДЛЯ СБРОСА ПАРОЛЯ:');
        console.log(resetUrl);
        console.log('------------------------------------------------');

        try {
            await transporter.sendMail({
                from: '"OneFit Support" <mr.goodnes@mail.ru>',
                to: email,
                subject: 'Сброс пароля OneFit',
                text: `Вы запросили сброс пароля. Перейдите по ссылке: ${resetUrl}`,
                html: `
                    <h3>Сброс пароля</h3>
                    <p>Для создания нового пароля перейдите по ссылке ниже:</p>
                    <a href="${resetUrl}" target="_blank">${resetUrl}</a>
                    <p>Ссылка действительна 1 час.</p>
                `
            });
        } catch (mailError) {
            console.error("Ошибка отправки письма:", mailError);
        }

        res.json({ success: true, message: 'Ссылка отправлена на почту (и выведена в консоль сервера)' });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};
exports.resetPassword = async (req, res) => {
    const { token, newPassword } = req.body;

    if (!newPassword || newPassword.length < 8) {
        return res.status(400).json({ message: 'Пароль должен быть не менее 8 символов' });
    }

    try {
        const [users] = await pool.query(
            'SELECT * FROM users WHERE reset_token = ? AND reset_token_expires > NOW()', 
            [token]
        );

        if (users.length === 0) {
            return res.status(400).json({ message: 'Ссылка недействительна или устарела' });
        }
        const user = users[0];

        const password_hash = await bcrypt.hash(newPassword, SALT_ROUNDS);

        await pool.query(
            'UPDATE users SET password_hash = ?, reset_token = NULL, reset_token_expires = NULL WHERE id = ?',
            [password_hash, user.id]
        );

        res.json({ success: true, message: 'Пароль успешно изменен' });

    } catch (err) {
        res.status(500).json({ message: 'Ошибка при смене пароля' });
    }
};