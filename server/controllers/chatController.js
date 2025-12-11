const { pool } = require('../config/db');
require('dotenv').config();

const Groq = require("groq-sdk");

const GROQ_API_KEY = process.env.GROQ_API_KEY;

async function callGroqApi(prompt) {
    if (!GROQ_API_KEY) {
        return { text: `[DEMO] Ключ GROQ_API_KEY не найден в .env`, sources: [] };
    }

    try {
        const groq = new Groq({ apiKey: GROQ_API_KEY });

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "Ты — профессиональный фитнес-тренер и диетолог приложения 1Fit. Твоя задача — мотивировать, давать советы по питанию и тренировкам. Отвечай на русском языке. Будь краток (максимум 3-4 предложения) и позитивен. Используй эмодзи."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],

            model: "llama-3.3-70b-versatile", 
            
            temperature: 0.7,
            max_tokens: 300,
        });

        const text = completion.choices[0]?.message?.content || "Не удалось получить ответ.";
        return { text: text, sources: [] };

    } catch (error) {
        console.error("Groq API Error:", error.message);
        
        if (error.message.includes('401')) {
            return { text: "⚠️ Неверный API ключ Groq. Проверьте .env", sources: [] };
        }
        
        if (error.message.includes('400') || error.message.includes('model')) {
             return { text: "⚠️ Ошибка модели AI. Попробуйте позже.", sources: [] };
        }
        
        return { text: "Произошла ошибка связи с AI сервисом.", sources: [] };
    }
}


exports.handleChat = async (req, res) => {
    const { prompt } = req.body;
    const user = req.user; 

    if (!prompt) {
        return res.status(400).json({ message: 'Prompt is required.' });
    }

    try {
        // ответ от AI
        const { text: aiResponse, sources } = await callGroqApi(prompt);

        // если пользователь АВТОРИЗОВАН, сохраняем в БД
        if (user && user.id) {
            // сохраняем вопрос
            await pool.query(
                'INSERT INTO chat_history (user_id, role, content) VALUES (?, ?, ?)',
                [user.id, 'user', prompt]
            );

            // сохраняем ответ (role = 'model')
            await pool.query(
                'INSERT INTO chat_history (user_id, role, content) VALUES (?, ?, ?)',
                [user.id, 'model', aiResponse]
            );
            console.log(`✅ История сохранена для user_id: ${user.id}`);
        }

        // отправляем ответ
        res.status(200).json({
            status: 'success',
            response: aiResponse,
            sources: sources
        });

    } catch (err) {
        console.error("Chat Controller Error:", err);
        res.status(500).json({ message: 'Server error processing chat.' });
    }
};


exports.getChatHistory = async (req, res) => {
    if (!req.user || !req.user.id) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const userId = req.user.id;

    try {
        const [rows] = await pool.query(
            'SELECT role, content, timestamp FROM chat_history WHERE user_id = ? ORDER BY timestamp ASC',
            [userId]
        );

        res.status(200).json({
            status: 'success',
            history: rows 
        });

    } catch (err) {
        console.error("History Controller Error:", err);
        res.status(500).json({ message: 'Server error fetching history.' });
    }
};