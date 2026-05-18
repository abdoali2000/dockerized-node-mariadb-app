const express = require('express');
const mariadb = require('mariadb');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = mariadb.createPool({
    host: 'database_container',
    user: 'root',
    password: 'my_secret_password',
    database: 'mytaskdb',
    connectionLimit: 5
});

async function initDB() {
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query(`CREATE DATABASE IF NOT EXISTS mytaskdb`);
        await conn.query(`USE mytaskdb`);
        await conn.query(`
            CREATE TABLE IF NOT EXISTS messages (
                id INT AUTO_INCREMENT PRIMARY KEY,
                text VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log("Database & Table initialized successfully.");
    } catch (err) {
        console.error("Error initializing database:", err);
    } finally {
        if (conn) conn.end();
    }
}

app.get('/api/messages', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query(`USE mytaskdb`);
        const rows = await conn.query("SELECT * FROM messages ORDER BY created_at DESC");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) conn.end();
    }
});

app.post('/api/messages', async (req, res) => {
    let conn;
    try {
        const { text } = req.body;
        conn = await pool.getConnection();
        await conn.query(`USE mytaskdb`);
        await conn.query("INSERT INTO messages (text) VALUES (?)", [text]);
        res.status(201).json({ message: "Message stored successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    } finally {
        if (conn) conn.end();
    }
});

const PORT = 5000;
app.listen(PORT, async () => {
    console.log(`Backend running on port ${PORT}`);
    setTimeout(initDB, 5000);
});
