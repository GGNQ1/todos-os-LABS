const express = require("express");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "Projects.html"));
});

app.get("/cadastra", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "Cadastro.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "Login.html"));
});

app.post("/login", (req, res) => {
  const { usuario, senha } = req.body;

  let status = "";

  if (usuario === "admin" && senha === "123") {
    status = "Login realizado com sucesso!";
  } else {
    status = "Usuário ou senha incorretos!";
  }

  res.render("resposta", { status });
});

app.listen(80, () => {
  console.log("Servidor rodando na porta 80");
});