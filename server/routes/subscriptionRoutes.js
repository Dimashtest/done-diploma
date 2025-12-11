const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM subscriptions');
        const result = rows.map(item => ({ ...item, isPopular: !!item.is_popular }));
        res.json(result);
    } catch (err) { res.status(500).json({ message: 'Error' }); }
});

module.exports = router;