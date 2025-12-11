const { pool } = require('../config/db');
const path = require('path')
const fs = require('fs')

// получить все записи на занятия (с именами и телефонами)
exports.getAllBookings = async (req, res) => {
    try {
        const sql = `
            SELECT b.id, b.selected_day, b.selected_time, b.booking_date,
                   u.username, u.full_name, u.phone,
                   g.name as gym_name
            FROM bookings b
            JOIN users u ON b.user_id = u.id
            JOIN gyms g ON b.gym_id = g.id
            ORDER BY b.booking_date DESC
        `;
        const [rows] = await pool.query(sql);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка получения записей' });
    }
};

// удаление любой записи
exports.deleteBooking = async (req, res) => {
    try {
        await pool.query('DELETE FROM bookings WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ message: 'Ошибка удаления' });
    }
};

// получить список подписчиков (У кого есть активная подписка)
exports.getSubscribers = async (req, res) => {
    try {
        const sql = `
            SELECT id, username, full_name, phone, email, subscription_plan_id, subscription_expires_at 
            FROM users 
            WHERE subscription_expires_at > NOW()
        `;
        const [rows] = await pool.query(sql);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Ошибка получения подписчиков' });
    }
};

// аннулировать подписку (удалить дату окончания)
exports.cancelSubscription = async (req, res) => {
    try {
        await pool.query(
            'UPDATE users SET subscription_plan_id = NULL, subscription_expires_at = NULL WHERE id = ?', 
            [req.params.id]
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ message: 'Ошибка отмены подписки' });
    }
};

// все посты
exports.getAllPosts = async (req, res) => {
    try {
        const sql = `
            SELECT p.id, p.content, p.image_url, p.created_at, p.views,
                   u.username
            FROM posts p
            JOIN users u ON p.user_id = u.id
            ORDER BY p.created_at DESC
        `;
        const [rows] = await pool.query(sql);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Ошибка получения постов' });
    }
};

// Удалить пост (и картинку к нему)
exports.deletePost = async (req, res) => {
    const postId = req.params.id;
    try {
        const [posts] = await pool.query('SELECT image_url FROM posts WHERE id = ?', [postId]);
        
        if (posts.length > 0 && posts[0].image_url) {

            const relativePath = posts[0].image_url.startsWith('/') ? posts[0].image_url.substring(1) : posts[0].image_url;
            const filePath = path.join(__dirname, '..', relativePath); // .. чтобы выйти из папки server/controller в корень server
            
            fs.unlink(filePath, (err) => {
                if (err) console.error("Ошибка удаления файла:", err);
            });
        }

        await pool.query('DELETE FROM posts WHERE id = ?', [postId]);
        
        res.json({ success: true, message: 'Пост удален' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка удаления поста' });
    }
};