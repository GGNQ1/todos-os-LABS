const express = require("express");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const PORT = 80;

const db = new sqlite3.Database("./blog.db");

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS posts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT,
            resumo TEXT,
            conteudo TEXT
        )
    `);
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use("/html", express.static(path.join(__dirname, "html")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ROTA PRINCIPAL
app.get("/", (req, res) => {
    res.redirect("/html/Projects.html");
});

app.get("/blog", (req, res) => {

    db.all("SELECT * FROM posts", [], (err, rows) => {

        if (err) {
            throw err;
        }

        res.render("blog", { posts: rows });
    });

});

app.get("/cadastrar", (req, res) => {
    res.sendFile(path.join(__dirname, "html", "cadastrar_post.html"));
});

app.post("/salvar-post", (req, res) => {

    const { titulo, resumo, conteudo } = req.body;

    db.run(
        "INSERT INTO posts (titulo, resumo, conteudo) VALUES (?, ?, ?)",
        [titulo, resumo, conteudo],
        (err) => {

            if (err) {
                throw err;
            }

            res.redirect("/blog");
        }
    );
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});