import React, { useState, useMemo } from 'react';
import Pagination from '../components/Pagination';
import { Sale } from '../types/sale';
import './VendasPage.css';

const PAGE_SIZE = 5;

const INITIAL_SALES: Sale[] = [
  { id: 'VEN-1001', cliente: 'Daniel Silva', data: '2026-07-15', valorTotal: 4599.90, status: 'pago', metodoPagamento: 'Cartão de Crédito' },
  { id: 'VEN-1002', cliente: 'Maria Oliveira', data: '2026-07-15', valorTotal: 89.90, status: 'pago', metodoPagamento: 'Pix' },
  { id: 'VEN-1003', cliente: 'Empresa Alfa Ltda', data: '2026-07-14', valorTotal: 1299.00, status: 'pendente', metodoPagamento: 'Boleto' },
  { id: 'VEN-1004', cliente: 'Carlos Souza', data: '2026-07-13', valorTotal: 349.00, status: 'pago', metodoPagamento: 'Pix' },
  { id: 'VEN-1005', cliente: 'Ana Costa', data: '2026-07-12', valorTotal: 199.90, status: 'cancelado', metodoPagamento: 'Cartão de Crédito' },
  { id: 'VEN-1006', cliente: 'Roberto Alves', data: '2026-07-10', valorTotal: 850.00, status: 'pago', metodoPagamento: 'Boleto' },
];

function VendasPage() {
  const [sales] = useState<Sale[]>(INITIAL_SALES);
  const [page, setPage] = useState(1);

  const kpis = useMemo(() => {
    const totalFaturado = sales
      .filter(s => s.status === 'pago')
      .reduce((acc, s) => acc + s.valorTotal, 0);

    const qtdPagas = sales.filter(s => s.status === 'pago').length;
    const qtdPendentes = sales.filter(s => s.status === 'pendente').length;

    return { totalFaturado, qtdPagas, qtdPendentes };
  }, [sales]);

  const totalPages = Math.max(1, Math.ceil(sales.length / PAGE_SIZE));

  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return sales.slice(start, start + PAGE_SIZE);
  }, [sales, page]);

  const formatCurrency = (value: number) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const formatDate = (dateString: string) => {
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <h1>Relatório de Vendas</h1>
          <p className="page__subtitle">Controle financeiro, faturamento e status de transações</p>
        </div>
      </header>

      <div className="kpi-container">
        <div className="kpi-card kpi-card--success">
          <span className="kpi-card__title">Faturamento (Pago)</span>
          <span className="kpi-card__value">{formatCurrency(kpis.totalFaturado)}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-card__title">Vendas Confirmadas</span>
          <span className="kpi-card__value">{kpis.qtdPagas}</span>
        </div>
        <div className="kpi-card kpi-card--warning">
          <span className="kpi-card__title">Aguardando Pagamento</span>
          <span className="kpi-card__value">{kpis.qtdPendentes}</span>
        </div>
      </div>

      <div className="page__card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Cód. Venda</th>
                <th>Cliente</th>
                <th>Data</th>
                <th>Método</th>
                <th>Valor Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((s) => (
                <tr key={s.id}>
                  <td><code>{s.id}</code></td>
                  <td>{s.cliente}</td>
                  <td>{formatDate(s.data)}</td>
                  <td>{s.metodoPagamento}</td>
                  <td className="sale-value">{formatCurrency(s.valorTotal)}</td>
                  <td>
                    <span className={`badge badge--status-${s.status}`}>
                      {s.status === 'pago' && 'Pago'}
                      {s.status === 'pendente' && 'Pendente'}
                      {s.status === 'cancelado' && 'Cancelado'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination
          page={page}
          totalPages={totalPages}
          totalItems={sales.length}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}

export default VendasPage;