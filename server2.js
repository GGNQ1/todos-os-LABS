const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const Usuario = require("./models/Usuario");
const Carro = require("./models/Carro");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/lab10");

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));


// Página inicial
app.get("/", (req, res) => {
    res.redirect("/carros");
});


// Cadastro
app.get("/cadastro", (req, res) => {
    res.render("cadastro");
});

app.post("/cadastro", async (req, res) => {

    await Usuario.create({
        nome: req.body.nome,
        login: req.body.login,
        senha: req.body.senha
    });

    res.redirect("/login");
});


// Login
app.get("/login", (req, res) => {
    res.render("login");
});

app.post("/login", async (req, res) => {

    const usuario = await Usuario.findOne({
        login: req.body.login,
        senha: req.body.senha
    });

    if(usuario){
        res.redirect("/carros");
    } else {
        res.send("Usuário inválido");
    }

});


// Listar carros
app.get("/carros", async (req, res) => {

    const carros = await Carro.find();

    res.render("carros", { carros });

});


// Gerenciar carros
app.get("/gerenciar", async (req, res) => {

    const carros = await Carro.find();

    res.render("gerenciar", { carros });

});


// Adicionar carro
app.post("/adicionar", async (req, res) => {

    await Carro.create({
        marca: req.body.marca,
        modelo: req.body.modelo,
        ano: req.body.ano,
        quantidade: req.body.quantidade
    });

    res.redirect("/gerenciar");

});


// Editar carro
app.post("/editar/:id", async (req, res) => {

    await Carro.findByIdAndUpdate(req.params.id, {
        marca: req.body.marca,
        modelo: req.body.modelo,
        ano: req.body.ano,
        quantidade: req.body.quantidade
    });

    res.redirect("/gerenciar");

});


// Deletar carro
app.get("/deletar/:id", async (req, res) => {

    await Carro.findByIdAndDelete(req.params.id);

    res.redirect("/gerenciar");

});


// Vender carro
app.get("/vender/:id", async (req, res) => {

    const carro = await Carro.findById(req.params.id);

    if(carro.quantidade > 0){

        carro.quantidade--;

        await carro.save();
    }

    res.redirect("/gerenciar");

});


app.listen(80, () => {
    console.log("Servidor rodando na porta 80");
});