const { pool } = require('../config/db');

// получить посты
exports.getPosts = async (req, res) => {
    const currentUserId = req.query.userId || 0;
    const sql = `
        SELECT 
            p.*,
            u.username, u.avatar_url as user_avatar,
            g.name as gym_name, g.image_url as gym_image, g.rating as gym_rating,
            (SELECT COUNT(*) FROM post_likes WHERE post_id = p.id) as likes_count,
            (SELECT COUNT(*) FROM post_comments WHERE post_id = p.id) as comments_count,
            EXISTS(SELECT 1 FROM post_likes WHERE post_id = p.id AND user_id = ?) as is_liked
        FROM posts p
        JOIN users u ON p.user_id = u.id
        LEFT JOIN gyms g ON p.gym_id = g.id
        ORDER BY p.created_at DESC
    `;
    try {
        const [rows] = await pool.query(sql, [currentUserId]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Ошибка' });
    }
};

// создать пост
exports.createPost = async (req, res) => {
    const { content, gymId } = req.body;
    const userId = req.user.id;
    const file = req.file;

    if (!content && !file) return res.status(400).json({ message: 'Пустой пост' });

    const imageUrl = file ? `/uploads/${file.filename}` : null;

    const validGymId = (gymId && gymId !== 'null' && gymId !== '') ? gymId : null;

    try {
        await pool.query(
            'INSERT INTO posts (user_id, gym_id, content, image_url) VALUES (?, ?, ?, ?)',
            [userId, validGymId, content, imageUrl]
        );
        res.status(201).json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Ошибка создания' });
    }
};

// лайк поста
exports.toggleLike = async (req, res) => {
    const userId = req.user.id;
    const postId = req.params.id;
    try {
        const [exists] = await pool.query('SELECT 1 FROM post_likes WHERE user_id = ? AND post_id = ?', [userId, postId]);
        if (exists.length > 0) {
            await pool.query('DELETE FROM post_likes WHERE user_id = ? AND post_id = ?', [userId, postId]);
            res.json({ liked: false });
        } else {
            await pool.query('INSERT INTO post_likes (user_id, post_id) VALUES (?, ?)', [userId, postId]);
            res.json({ liked: true });
        }
    } catch (err) { res.status(500).json({ message: 'Ошибка' }); }
};

// просмотры
exports.incrementView = async (req, res) => {
    try {
        await pool.query('UPDATE posts SET views = views + 1 WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ message: 'Ошибка' }); }
};

// добавить комментарий (с поддержкой ответов)
exports.addComment = async (req, res) => {
    const { content, parentId } = req.body;
    const userId = req.user.id;
    const postId = req.params.id;

    if (!content) return res.status(400).json({ message: 'Пусто' });

    try {
        await pool.query(
            'INSERT INTO post_comments (post_id, user_id, content, parent_id) VALUES (?, ?, ?, ?)',
            [postId, userId, content, parentId || null]
        );
        const [newComment] = await pool.query(`
            SELECT c.*, u.username, u.avatar_url, 0 as likes_count, 0 as is_liked
            FROM post_comments c 
            JOIN users u ON c.user_id = u.id 
            WHERE c.id = LAST_INSERT_ID()
        `);
        res.status(201).json(newComment[0]);
    } catch (err) { res.status(500).json({ message: 'Ошибка' }); }
};

// получить комментарии (с лайками)
exports.getComments = async (req, res) => {
    const currentUserId = req.query.userId || 0;
    try {
        const sql = `
            SELECT 
                c.*, 
                u.username, u.avatar_url,
                (SELECT COUNT(*) FROM comment_likes WHERE comment_id = c.id) as likes_count,
                EXISTS(SELECT 1 FROM comment_likes WHERE comment_id = c.id AND user_id = ?) as is_liked
            FROM post_comments c 
            JOIN users u ON c.user_id = u.id 
            WHERE c.post_id = ? 
            ORDER BY c.created_at ASC
        `;
        const [rows] = await pool.query(sql, [currentUserId, req.params.id]);
        res.json(rows);
    } catch (err) { res.status(500).json({ message: 'Ошибка' }); }
};

// лайк КОММЕНТАРИЯ
exports.toggleCommentLike = async (req, res) => {
    const userId = req.user.id;
    const commentId = req.params.id;
    try {
        const [exists] = await pool.query('SELECT 1 FROM comment_likes WHERE user_id = ? AND comment_id = ?', [userId, commentId]);
        if (exists.length > 0) {
            await pool.query('DELETE FROM comment_likes WHERE user_id = ? AND comment_id = ?', [userId, commentId]);
            res.json({ liked: false });
        } else {
            await pool.query('INSERT INTO comment_likes (user_id, comment_id) VALUES (?, ?)', [userId, commentId]);
            res.json({ liked: true });
        }
    } catch (err) { res.status(500).json({ message: 'Ошибка' }); }
};