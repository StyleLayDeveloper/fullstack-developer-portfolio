const bcrypt = require("bcrypt");


async function login(req, res) {
    const { username, password } = req.body;

    if (username !== process.env.ADMIN_USERNAME) {
        return res.status(401).json({
            success: false,
            message: "Неверный логин или пароль"
        });
    }

    const passwordMatch = await bcrypt.compare(
        password,
        process.env.ADMIN_PASSWORD_HASH
    );

    if (!passwordMatch) {
        return res.status(401).json({
            success: false,
            message: "Неверный логин или пароль"
        });
    }

    req.session.regenerate((error) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Не удалось создать сессию"
            });
        }

        req.session.isAdmin = true;

        req.session.save((error) => {
            if (error) {
                return res.status(500).json({
                    success: false,
                    message: "Не удалось сохранить сессию"
                });
            }

            res.json({
                success: true,
                message: "Авторизация успешна"
            });
        });
    });
}


function checkAuth(req, res) {
    res.json({
        isAdmin: req.session.isAdmin === true
    });
}

function logout(req, res) {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Не удалось выйти из системы"
            });
        }

        res.clearCookie("connect.sid");

        res.json({
            success: true,
            message: "Вы успешно вышли из системы"
        });
    });
}

module.exports = {
    login,
    checkAuth,
    logout
};