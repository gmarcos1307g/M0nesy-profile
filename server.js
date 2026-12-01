const express = require("express");
const Database = require("better-sqlite3");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const db = new Database(path.join(__dirname, "messages.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

app.use(express.json({ limit: "20kb" }));
app.use(express.static(__dirname));

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (typeof name !== "string" || name.trim().length < 2 ||
      typeof email !== "string" || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) ||
      typeof message !== "string" || message.trim().length < 5) {
    return res.status(400).json({ error: "Dados inválidos. Confira os campos." });
  }
  try {
    const insert = db.prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)");
    const result = insert.run(name.trim(), email.trim(), message.trim());
    return res.status(201).json({ success: true, id: result.lastInsertRowid });
  } catch (error) {
    console.error("Erro ao salvar mensagem:", error.message);
    return res.status(500).json({ error: "Erro interno ao salvar a mensagem." });
  }
});

app.listen(PORT, () => {
  console.log(`Projeto m0NESY disponível em http://localhost:${PORT}`);
});
