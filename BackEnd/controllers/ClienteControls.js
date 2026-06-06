const express = require('express');
const router = express.Router();
const Cliente = require("../models/Cliente");

// GET - Buscar todos os clientes (mostrar todos os fofuxos)
router.get('/', async (req, res) => {
  try {
    const clientes = await Cliente.find();
    res.status(200).json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Cadastrar novo cliente (um novo amigo da padaria)
router.post('/', async (req, res) => {
  try {
    const { nome, email, pedidos } = req.body;
    const newCliente = new Cliente({ nome, email, pedidos });
    await newCliente.save();
    res.status(201).json({ message: '🧁 Novo cliente cadastrado com sucesso! Bem vindo à Padaria Fofura! 🎉' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Buscar cliente por ID
router.get('/:id', async (req, res) => {
  try {
    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) {
      return res.status(404).json({ message: '😢 Cliente não encontrado...' });
    }
    res.status(200).json(cliente);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT - Atualizar cliente
router.put('/:id', async (req, res) => {
  try {
    const { nome, email, pedidos } = req.body;
    await Cliente.findByIdAndUpdate(req.params.id, { nome, email, pedidos });
    res.status(200).json({ message: '✨ Cliente atualizado com sucesso! Que fofura! ✨' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE - Deletar cliente
router.delete('/:id', async (req, res) => {
  try {
    await Cliente.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: '🍪 Cliente removido... Até logo, esperamos você de volta! 💕' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;