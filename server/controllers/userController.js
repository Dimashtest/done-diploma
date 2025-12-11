const { pool } = require('../config/db');
const bcrypt = require('bcryptjs');

// загрузка аватарки
exports.uploadAvatar = async (req, res) => {
    const userId = req.user.id;
    
    if (!req.file) {
        return res.status(400).json({ message: 'Файл не загружен' });
    }

    const avatarUrl = `/uploads/${req.file.filename}`;

    try {
        await pool.query('UPDATE users SET avatar_url = ? WHERE id = ?', [avatarUrl, userId]);
        
        const [rows] = await pool.query(
            'SELECT id, username, email, full_name, phone, subscription_plan_id, subscription_expires_at, avatar_url, role FROM users WHERE id = ?', 
            [userId]
        );
        
        res.json({ success: true, user: rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка сохранения аватарки' });
    }
};

// обновить профиль
exports.updateProfile = async (req, res) => {
    const { full_name, phone } = req.body;
    const userId = req.user.id;

    try {
        await pool.query('UPDATE users SET full_name = ?, phone = ? WHERE id = ?', [full_name, phone, userId]);
        
        // 🔥 ИСПРАВЛЕНО: Добавлено поле role и avatar_url
        const [rows] = await pool.query(
            'SELECT id, username, email, full_name, phone, subscription_plan_id, subscription_expires_at, avatar_url, role FROM users WHERE id = ?', 
            [userId]
        );
        
        res.json({ success: true, user: rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка обновления профиля' });
    }
};

// сменить пароль
exports.changePassword = async (req, res) => {
    const { oldPassword, newPassword } = req.body;
    const userId = req.user.id;
    try {
        const [rows] = await pool.query('SELECT password_hash FROM users WHERE id = ?', [userId]);
        const user = rows[0];
        const isMatch = await bcrypt.compare(oldPassword, user.password_hash);
        if (!isMatch) return res.status(400).json({ message: 'Старый пароль неверен' });

        const salt = await bcrypt.genSalt(10);
        const newHash = await bcrypt.hash(newPassword, salt);
        await pool.query('UPDATE users SET password_hash = ? WHERE id = ?', [newHash, userId]);
        res.json({ success: true, message: 'Пароль изменен' });
    } catch (err) {
        res.status(500).json({ message: 'Ошибка смены пароля' });
    }
};

// подписка
exports.subscribe = async (req, res) => {
    const { planId, months } = req.body;
    const userId = req.user.id;
    try {
        const [users] = await pool.query('SELECT subscription_expires_at FROM users WHERE id = ?', [userId]);
        if (users[0].subscription_expires_at && new Date(users[0].subscription_expires_at) > new Date()) {
            return res.status(400).json({ message: 'Подписка уже активна' });
        }
        const expiryDate = new Date();
        expiryDate.setMonth(expiryDate.getMonth() + months);
        
        await pool.query('UPDATE users SET subscription_plan_id = ?, subscription_expires_at = ? WHERE id = ?', [planId, expiryDate, userId]);
        
        const [updated] = await pool.query(
            'SELECT id, username, email, full_name, phone, subscription_plan_id, subscription_expires_at, avatar_url, role FROM users WHERE id = ?', 
            [userId]
        );
        
        res.json({ success: true, user: updated[0] });
    } catch (err) {
        res.status(500).json({ message: 'Ошибка подписки' });
    }
};