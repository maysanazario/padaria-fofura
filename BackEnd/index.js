const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = 8081;

const clienteController = require('./controllers/ClienteControls');

// Middlewares
app.use(bodyParser.json());
app.use(cors());

// Conectar ao MongoDB (versão corrigida - sem as opções obsoletas)
mongoose.connect('mongodb://localhost:27017/PadariaFofura')
.then(() => console.log('🍰 Conectado ao MongoDB com sucesso!'))
.catch(err => console.error('Erro ao conectar:', err));

// Rota de teste
app.get('/', (req, res) => {
  res.send('🐱 Bem-vindo à API da Padaria Fofura! Seu docinho está pronto! 🍪');
});

// Rotas
app.use('/cliente', clienteController);

// Middleware de erro
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Algo deu errado na cozinha... 🥺');
});

app.listen(port, () => {
  console.log(`🎂 Servidor rodando na porta ${port}! A Padaria está aberta! 🥐`);
});