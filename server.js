require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");

const db = require("./src/database/database");

const messageRoutes = require("./src/routes/messageRoutes");
const authRoutes = require("./src/routes/authRoutes");

const app = express();

if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60
    }
}));
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use("/api/messages", messageRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
    console.log("Database is ready:", !!db);
    console.log(`Server is running at http://localhost:${PORT}`);
});
