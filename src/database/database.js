const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "portfolio.db");
const db = new Database(dbPath);

db.prepare(`
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`).run();

module.exports = db;

console.log("SQLite database connected successfully!");
