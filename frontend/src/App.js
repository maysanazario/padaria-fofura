import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:8081/cliente';

function App() {
  const [clientes, setClientes] = useState([]);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    pedidos: [{ item: '', quantidade: 1, preco: '' }]
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Buscar clientes ao carregar a página
  useEffect(() => {
    buscarClientes();
  }, []);

  const buscarClientes = async () => {
    try {
      const response = await axios.get(API_URL);
      setClientes(response.data);
    } catch (error) {
      console.error('Erro ao buscar clientes:', error);
      alert('Erro ao conectar com o servidor. Verifique se o backend está rodando!');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar campos
    if (!formData.nome || !formData.email) {
      alert('Por favor, preencha nome e email! 🥺');
      return;
    }

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
        alert('✨ Cliente atualizado com sucesso! ✨');
      } else {
        await axios.post(API_URL, formData);
        alert('🧁 Novo cliente cadastrado! Bem vindo à Padaria Fofura! 🎉');
      }
      buscarClientes();
      resetForm();
    } catch (error) {
      alert('Ops! Algo deu errado: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleDelete = async (id, nome) => {
    if (window.confirm(`🥺 Tem certeza que quer remover ${nome} da sua lista de clientes fofos?`)) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        alert('🍪 Cliente removido... Até logo! 💕');
        buscarClientes();
      } catch (error) {
        alert('Erro ao deletar cliente');
      }
    }
  };

  const handleEdit = (cliente) => {
    setFormData({
      nome: cliente.nome,
      email: cliente.email,
      pedidos: cliente.pedidos && cliente.pedidos.length > 0 ? cliente.pedidos : [{ item: '', quantidade: 1, preco: '' }]
    });
    setEditingId(cliente._id);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      nome: '',
      email: '',
      pedidos: [{ item: '', quantidade: 1, preco: '' }]
    });
    setEditingId(null);
    setShowForm(false);
  };

  const addPedido = () => {
    setFormData({
      ...formData,
      pedidos: [...formData.pedidos, { item: '', quantidade: 1, preco: '' }]
    });
  };

  const updatePedido = (index, field, value) => {
    const novosPedidos = [...formData.pedidos];
    novosPedidos[index][field] = value;
    setFormData({ ...formData, pedidos: novosPedidos });
  };

  const removePedido = (index) => {
    const novosPedidos = formData.pedidos.filter((_, i) => i !== index);
    setFormData({ ...formData, pedidos: novosPedidos });
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>🍰 Padaria Fofura 🥐</h1>
          <p>✨ O lugar mais doce do seu dia! ✨</p>
          <div className="emoji-float">🐱 🐶 🐰 🦊</div>
        </div>
      </header>

      <div className="container">
        <button className="btn-add" onClick={() => setShowForm(!showForm)}>
          {showForm ? '📋 Ver Clientes Cadastrados' : '🧁 Adicionar Novo Cliente'}
        </button>

        {showForm && (
          <div className="form-card">
            <h2>{editingId ? '✏️ Editando Cliente' : '💖 Cadastrar Cliente Fofo'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>🍭 Nome do Cliente:</label>
                <input
                  type="text"
                  placeholder="Ex: Maria Silva"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  required
                />
              </div>

              <div className="input-group">
                <label>📧 E-mail:</label>
                <input
                  type="email"
                  placeholder="cliente@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="pedidos-section">
                <h3>🍪 Pedidos Fofos:</h3>
                {formData.pedidos.map((pedido, index) => (
                  <div key={index} className="pedido-item">
                    <div className="pedido-inputs">
                      <input
                        type="text"
                        placeholder="🍰 Item (ex: Cupcake)"
                        value={pedido.item}
                        onChange={(e) => updatePedido(index, 'item', e.target.value)}
                        required
                      />
                      <input
                        type="number"
                        placeholder="Quantidade"
                        value={pedido.quantidade}
                        onChange={(e) => updatePedido(index, 'quantidade', e.target.value)}
                        required
                        min="1"
                      />
                      <input
                        type="number"
                        step="0.01"
                        placeholder="Preço R$"
                        value={pedido.preco}
                        onChange={(e) => updatePedido(index, 'preco', e.target.value)}
                        required
                      />
                    </div>
                    {formData.pedidos.length > 1 && (
                      <button type="button" className="btn-remove-pedido" onClick={() => removePedido(index)}>
                        ❌
                      </button>
                    )}
                  </div>
                ))}

                <button type="button" className="btn-add-pedido" onClick={addPedido}>
                  ➕ Adicionar mais um pedido
                </button>
              </div>

              <div className="form-buttons">
                <button type="submit" className="btn-save">
                  {editingId ? '💾 Salvar Alterações' : '🎂 Cadastrar Cliente'}
                </button>
                {editingId && (
                  <button type="button" className="btn-cancel" onClick={resetForm}>
                    ❌ Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {!showForm && (
          <div className="clientes-list">
            <div className="list-header">
              <h2>🍪 Nossos Clientes Fofos 🍪</h2>
              <div className="client-count">🌟 {clientes.length} clientes cadastrados</div>
            </div>

            {clientes.length === 0 ? (
              <div className="empty-state">
                <div className="empty-emoji">😢🍰</div>
                <p>Ainda não temos clientes cadastrados...</p>
                <p>Clique em "Adicionar Novo Cliente" para começar! 🎉</p>
              </div>
            ) : (
              <div className="cards">
                {clientes.map((cliente) => (
                  <div key={cliente._id} className="card">
                    <div className="card-header">
                      <div className="client-avatar">
                        <span className="avatar-emoji">🐱</span>
                        <h3>{cliente.nome}</h3>
                      </div>
                      <div className="card-actions">
                        <button className="btn-edit" onClick={() => handleEdit(cliente)} title="Editar">
                          ✏️
                        </button>
                        <button className="btn-delete" onClick={() => handleDelete(cliente._id, cliente.nome)} title="Excluir">
                          🗑️
                        </button>
                      </div>
                    </div>

                    <p className="client-email">📧 {cliente.email}</p>

                    {cliente.pedidos && cliente.pedidos.length > 0 && (
                      <div className="pedidos-list">
                        <strong>🍪 Pedidos:</strong>
                        {cliente.pedidos.map((pedido, idx) => (
                          <div key={idx} className="pedido-item-card">
                            <span className="pedido-emoji">🥐</span>
                            <span>{pedido.quantidade}x {pedido.item}</span>
                            <span className="pedido-price">R$ {parseFloat(pedido.preco).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="card-footer">
                      <small>📅 Cliente desde: {new Date(cliente.dataCadastro).toLocaleDateString('pt-BR')}</small>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="footer">
        <p>🍰 Padaria Fofura - Feito com muito amor e açúcar! 🎂</p>
        <p>✨ Todos os direitos reservados para os fofuxos ✨</p>
      </footer>
    </div>
  );
}

export default App;