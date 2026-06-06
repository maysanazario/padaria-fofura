const mongoose = require('mongoose');

const PedidoSchema = new mongoose.Schema({
  item: { type: String, required: true },
  quantidade: { type: Number, required: true, min: 1 },
  preco: { type: Number, required: true }
});

const ClienteSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  pedidos: [PedidoSchema],
  dataCadastro: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Cliente', ClienteSchema);