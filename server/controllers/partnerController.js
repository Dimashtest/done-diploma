const { pool } = require('../config/db');

// создать заявку (Публичный доступ)
exports.createRequest = async (req, res) => {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ message: 'Укажите номер телефона' });

    try {
        await pool.query('INSERT INTO partnership_requests (phone) VALUES (?)', [phone]);
        res.status(201).json({ success: true, message: 'Заявка принята' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
};

// получить все заявки (Только Админ)
exports.getAllRequests = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM partnership_requests ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Ошибка получения заявок' });
    }
};

// удалить заявку (Только Админ)
exports.deleteRequest = async (req, res) => {
    try {
        await pool.query('DELETE FROM partnership_requests WHERE id = ?', [req.params.id]);
        res.json({ success: true, message: 'Заявка удалена' });
    } catch (err) {
        res.status(500).json({ message: 'Ошибка удаления' });
    }
};