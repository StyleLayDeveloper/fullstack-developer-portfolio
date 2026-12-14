const db = require("../database/database");


function createMessage(req, res) {
    const { name, email, message } = req.body;

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof message !== "string"
    ) {
        return res.status(400).json({
            success: false,
            error: "Некорректные данные"
        });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
        return res.status(400).json({
            success: false,
            error: "Все поля обязательны для заполнения"
        });
    }

    const statement = db.prepare(`
        INSERT INTO messages (name, email, message)
        VALUES (?, ?, ?)
    `);

    statement.run(cleanName, cleanEmail, cleanMessage);

    res.status(201).json({
        success: true,
        message: "Сообщение успешно отправлено!"
    });
}

function getMessages(req, res) {
    try {
        const messages = db.prepare(`
            SELECT id, name, email, message, created_at
            FROM messages
            ORDER BY created_at DESC
        `).all();

        res.json({
            success: true,
            messages
        });

    } catch (error) {
        console.error("Ошибка при получении сообщений:", error);

        res.status(500).json({
            success: false,
            message: "Не удалось получить сообщения"
        });
    }
}

function deleteMessage(req, res) {
    try {
        const { id } = req.params;

        const result = db.prepare(`
            DELETE FROM messages
            WHERE id = ?
        `).run(id);

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                message: "Сообщение не найдено"
            });
        }

        res.json({
            success: true,
            message: "Сообщение успешно удалено"
        });

    } catch (error) {
        console.error("Ошибка при удалении сообщения:", error);

        res.status(500).json({
            success: false,
            message: "Не удалось удалить сообщение"
        });
    }
}

module.exports = {
    createMessage,
    getMessages,
    deleteMessage
};