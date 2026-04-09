const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const port = 3000;

app.use(express.json());

// Conecta ao arquivo SQLite (se não existir, ele cria na hora)
const db = new sqlite3.Database('dados.db');

// Cria a tabela automaticamente caso seja a primeira vez rodando
db.run("CREATE TABLE IF NOT EXISTS produtos (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT, preco REAL)");

// 1. GET: Retorna todos os produtos
app.get('/produtos', (req, res) => {
    db.all("SELECT * FROM produtos", [], (err, rows) => {
        res.json(rows);
    });
});

// 2. POST: Cria um novo produto
app.post('/produtos', (req, res) => {
    const { nome, preco } = req.body;
    db.run("INSERT INTO produtos (nome, preco) VALUES (?, ?)", [nome, preco], function() {
        res.json({ id: this.lastID, nome, preco });
    });
});

// 3. PUT: Atualiza todos os dados de um produto específico
app.put('/produtos/:id', (req, res) => {
    const id = req.params.id;
    const { nome, preco } = req.body;
    db.run("UPDATE produtos SET nome = ?, preco = ? WHERE id = ?", [nome, preco, id], () => {
        res.json({ id, nome, preco });
    });
});

// 4. PATCH: Atualiza apenas o preço de um produto específico
app.patch('/produtos/:id', (req, res) => {
    const id = req.params.id;
    const { preco } = req.body;
    db.run("UPDATE produtos SET preco = ? WHERE id = ?", [preco, id], () => {
        res.json({ id, preco });
    });
});

// 5. DELETE: Remove um produto específico
app.delete('/produtos/:id', (req, res) => {
    const id = req.params.id;
    db.run("DELETE FROM produtos WHERE id = ?", [id], () => {
        res.json({ mensagem: "Produto deletado com sucesso" });
    });
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});