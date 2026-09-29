const express = require('express');
const mongoose = require('mongoose');

const Usuario = require('./models/Usuario');

const app = express();

app.use(express.json());

mongoose.connect('mongodb://localhost:27017/crud_node')
    .then(() => console.log('MongoDB conectado!'))
    .catch(err => console.log('Erro ao conectar:', err));


// CREATE
app.post('/usuarios', async (req, res) => {
    try {
        const usuario = await Usuario.create(req.body);

        res.status(201).json(usuario);
    } catch (error) {
        res.status(400).json({ erro: error.message });
    }
});


// READ
app.get('/usuarios', async (req, res) => {
    try {
        const usuarios = await Usuario.find();

        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});


// READ - buscar um usuário pelo ID
app.get('/usuarios/:id', async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado'
            });
        }

        res.json(usuario);
    } catch (error) {
        res.status(400).json({ erro: error.message });
    }
});


// UPDATE
app.put('/usuarios/:id', async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado'
            });
        }

        res.json(usuario);
    } catch (error) {
        res.status(400).json({ erro: error.message });
    }
});


// DELETE
app.delete('/usuarios/:id', async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndDelete(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado'
            });
        }

        res.json({
            mensagem: 'Usuário excluído com sucesso'
        });
    } catch (error) {
        res.status(400).json({ erro: error.message });
    }
});


app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});