const { pool } = require('../config/db');

// все залы
exports.getAllGyms = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM gyms');
        
        // преобразуем формат БД в формат фронтенда
        const gyms = rows.map(gym => ({
            id: gym.id,
            name: gym.name,
            type: gym.type,
            rating: Number(gym.rating),
            coordinates: { lat: Number(gym.lat), lng: Number(gym.lng) },
            image: gym.image_url,
            details: gym.details 
        }));

        res.json(gyms);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка получения списка залов' });
    }
};

// запись в зал
exports.bookGym = async (req, res) => {
    const userId = req.user.id;
    // получаем day и time
    const { gymId, day, time } = req.body; 

    if (!day || !time) {
        return res.status(400).json({ message: 'Выберите день и время!' });
    }

    try {
        // проверяем, не записан ли он уже в этот зал на это же время (опционально)
        const [existing] = await pool.query(
            'SELECT id FROM bookings WHERE user_id = ? AND gym_id = ? AND selected_day = ? AND selected_time = ?', 
            [userId, gymId, day, time]
        );
        
        if (existing.length > 0) {
            return res.status(400).json({ message: 'Вы уже записаны на это время.' });
        }

        // записываем с временем
        await pool.query(
            'INSERT INTO bookings (user_id, gym_id, selected_day, selected_time) VALUES (?, ?, ?, ?)', 
            [userId, gymId, day, time]
        );
        
        res.json({ success: true, message: 'Запись успешно создана' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка при записи' });
    }
};

// получение записи
exports.getMyBookings = async (req, res) => {
    const userId = req.user.id;
    try {
        // достаем selected_day и selected_time
        const query = `
            SELECT b.id, b.booking_date, b.selected_day, b.selected_time, 
                   g.name, g.type, g.image_url 
            FROM bookings b
            JOIN gyms g ON b.gym_id = g.id
            WHERE b.user_id = ?
            ORDER BY b.booking_date DESC
        `;
        const [rows] = await pool.query(query, [userId]);
        
        // обрабатываем картинки
        const bookings = rows.map(b => ({
            ...b,
            image_url: b.image_url ? `http://localhost:3000${b.image_url}` : null
        }));

        res.json(bookings);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка получения записей' });
    }
};

exports.deleteBooking = async (req, res) => {
    const userId = req.user.id;
    const bookingId = req.params.id;

    try {
        // удаляем только если запись принадлежит этому пользователю
        const [result] = await pool.query(
            'DELETE FROM bookings WHERE id = ? AND user_id = ?', 
            [bookingId, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Запись не найдена или уже удалена' });
        }

        res.json({ success: true, message: 'Запись успешно отменена' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка при отмене записи' });
    }
};

// удалить зал (Только Админ)
exports.deleteGym = async (req, res) => {
    const gymId = req.params.id;
    try {
        await pool.query('DELETE FROM bookings WHERE gym_id = ?', [gymId]);
        
        await pool.query('DELETE FROM gyms WHERE id = ?', [gymId]);
        
        res.json({ success: true, message: 'Зал успешно удален' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка удаления зала' });
    }
};

// создать зал
exports.createGym = async (req, res) => {
    const { name, type, rating, lat, lng, description, disciplines, schedule } = req.body;
    const file = req.file;

    if (!name || !lat || !lng) {
        return res.status(400).json({ message: 'Заполните обязательные поля (Имя, Координаты)' });
    }

    const imageUrl = file ? `/uploads/${file.filename}` : '/default_gym.jpg';
        
    let detailsObj = {
        description: description || '',
        disciplines: disciplines ? JSON.parse(disciplines) : [],
        schedule: schedule ? JSON.parse(schedule) : []
    };

    try {
        await pool.query(
            'INSERT INTO gyms (name, type, rating, lat, lng, image_url, details) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [name, type, rating || 5.0, lat, lng, imageUrl, JSON.stringify(detailsObj)]
        );
        res.status(201).json({ success: true, message: 'Зал успешно создан' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка создания зала' });
    }
};