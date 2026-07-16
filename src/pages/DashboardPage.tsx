import React from 'react';
import './DashboardPage.css';

const STATS = [
  { label: 'Clientes Ativos', value: '142', color: '#3182ce', desc: '+12 este mês' },
  { label: 'Produtos em Estoque', value: '48', color: '#319795', desc: '5 com estoque baixo' },
  { label: 'Vendas Realizadas', value: '89', color: '#38a169', desc: '+18% vs mês anterior' },
  { label: 'Receita Mensal', value: 'R$ 15.420,90', color: '#805ad5', desc: 'Meta de R$ 20k' },
];

const RECENT_CLIENTS = [
  { nome: 'Carlos Souza', email: 'carlos@email.com', data: 'Há 10 min' },
  { nome: 'Empresa Alfa Ltda', email: 'contato@alfa.com', data: 'Há 1 hora' },
  { nome: 'Ana Costa', email: 'ana.costa@email.com', data: 'Ontem' },
];

const RECENT_SALES = [
  { id: 'VEN-1001', cliente: 'Daniel Silva', valor: 'R$ 4.599,90', status: 'pago' },
  { id: 'VEN-1002', cliente: 'Maria Oliveira', valor: 'R$ 89,90', status: 'pago' },
  { id: 'VEN-1003', cliente: 'Empresa Alfa', valor: 'R$ 1.299,00', status: 'pendente' },
];

function DashboardPage() {
  return (
    <div className="page dashboard">
      <header className="page__header">
        <div>
          <h1>Painel Geral</h1>
          <p className="page__subtitle">Bem-vindo de volta! Aqui está o resumo do seu CRM hoje.</p>
        </div>
      </header>

      <div className="dashboard__stats-grid">
        {STATS.map((stat, idx) => (
          <div key={idx} className="stat-card" style={{ borderTop: `4px solid ${stat.color}` }}>
            <span className="stat-card__label">{stat.label}</span>
            <span className="stat-card__value">{stat.value}</span>
            <span className="stat-card__desc">{stat.desc}</span>
          </div>
        ))}
      </div>

      <div className="dashboard__content-grid">
        <div className="dashboard__card">
          <div className="dashboard__card-header">
            <h3>Clientes Adicionados Recentemente</h3>
          </div>
          <div className="dashboard__list">
            {RECENT_CLIENTS.map((cli, idx) => (
              <div key={idx} className="dashboard__list-item">
                <div className="item-info">
                  <span className="item-info__primary">{cli.nome}</span>
                  <span className="item-info__secondary">{cli.email}</span>
                </div>
                <span className="item-badge">{cli.data}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard__card">
          <div className="dashboard__card-header">
            <h3>Últimas Transações</h3>
          </div>
          <div className="dashboard__list">
            {RECENT_SALES.map((sale, idx) => (
              <div key={idx} className="dashboard__list-item">
                <div className="item-info">
                  <span className="item-info__primary"><code>{sale.id}</code> - {sale.cliente}</span>
                  <span className="item-info__secondary">{sale.valor}</span>
                </div>
                <span className={`status-tag status-tag--${sale.status}`}>
                  {sale.status === 'pago' ? 'Concluída' : 'Pendente'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;