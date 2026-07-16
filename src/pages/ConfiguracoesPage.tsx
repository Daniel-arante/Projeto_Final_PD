import React, { useState } from 'react';
import './ConfiguracoesPage.css';

function ConfiguracoesPage() {
  const [nome, setNome] = useState('Daniel Arante');
  const [email, setEmail] = useState('daniel.arante@crm.com.br');
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifVendas, setNotifVendas] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000); 
  };

  return (
    <div className="page config-page">
      <header className="page__header">
        <div>
          <h1>Configurações do Sistema</h1>
          <p className="page__subtitle">Gerencie suas preferências de conta, notificações e segurança</p>
        </div>
      </header>

      {saveSuccess && (
        <div className="save-alert">
          ✨ Configurações salvas com sucesso!
        </div>
      )}

      <div className="config-grid">
        <form onSubmit={handleSubmit} className="page__card config-card">
          <h2 className="config-card__title">Perfil do Usuário</h2>
          
          <div className="form-group">
            <label className="form-group__label">Nome Completo</label>
            <input 
              type="text" 
              className="text-input" 
              value={nome} 
              onChange={(e) => setNome(e.target.value)} 
              required
            />
          </div>

          <div className="form-group">
            <label className="form-group__label">E-mail de Login</label>
            <input 
              type="email" 
              className="text-input" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required
            />
          </div>

          <button type="submit" className="action-btn">
            Salvar Alterações
          </button>
        </form>

        <div className="page__card config-card">
          <h2 className="config-card__title">Notificações por E-mail</h2>
          <p className="config-card__subtitle">Escolha quais avisos você quer receber</p>

          <div className="toggle-list">
            <div className="toggle-item">
              <div>
                <span className="toggle-item__title">Resumo Semanal de Vendas</span>
                <p className="toggle-item__desc">Receba um compilado com o faturamento do sistema</p>
              </div>
              <input 
                type="checkbox" 
                className="toggle-checkbox"
                checked={notifVendas} 
                onChange={() => setNotifVendas(!notifVendas)} 
              />
            </div>

            <div className="toggle-item">
              <div>
                <span className="toggle-item__title">Novos Clientes Cadastrados</span>
                <p className="toggle-item__desc">Seja avisado assim que um novo cliente se registrar</p>
              </div>
              <input 
                type="checkbox" 
                className="toggle-checkbox"
                checked={notifEmail} 
                onChange={() => setNotifEmail(!notifEmail)} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfiguracoesPage;