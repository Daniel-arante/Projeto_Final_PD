import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Pagination from '../components/Pagination';
import ClientFormModal from '../components/ClientFormModal';
import { Client, ClientFormData } from '../types/client';
import './ProdutosPage.css'; 

const PAGE_SIZE = 5;


const INITIAL_CLIENTS: Client[] = [
  { id: '1', nome: 'Daniel Silva', email: 'daniel@email.com', telefone: '(11) 98888-8888', documento: '123.456.789-00', ativo: true },
  { id: '2', nome: 'Maria Oliveira', email: 'maria@email.com', telefone: '(21) 97777-7777', documento: '987.654.321-11', ativo: true },
  { id: '3', nome: 'Empresa Alfa Ltda', email: 'contato@alfa.com', telefone: '(31) 3333-3333', documento: '12.345.678/0001-99', ativo: false },
];

function ClientesPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

 
  const load = useCallback(async () => {
    setLoading(true);
 
    if (clients.length === 0) {
      setClients(INITIAL_CLIENTS);
    }
    setLoading(false);
  }, [clients.length]);

  useEffect(() => {
    load();
  }, [load]);

  const totalPages = Math.max(1, Math.ceil(clients.length / PAGE_SIZE));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return clients.slice(start, start + PAGE_SIZE);
  }, [clients, page]);

  const openNew = () => {
    setEditingClient(null);
    setModalOpen(true);
  };

  const openEdit = (client: Client) => {
    setEditingClient(client);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingClient(null);
  };

  const handleSave = async (data: ClientFormData) => {
    if (editingClient) {
   
      setClients(prev => prev.map(c => c.id === editingClient.id ? { ...c, ...data } : c));
    } else {
      
      const newClient: Client = {
        id: String(Date.now()), 
        ...data
      };
      setClients(prev => [...prev, newClient]);
    }
    closeModal();
  };

  const handleDelete = async (client: Client) => {
    const ok = window.confirm(`Excluir o cliente "${client.nome}"?`);
    if (!ok) return;
    setClients(prev => prev.filter(c => c.id !== client.id));
  };

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <h1>Clientes</h1>
          <p className="page__subtitle">CRUD de exemplo — cadastro e manutenção de clientes</p>
        </div>
        <button type="button" className="btn btn--primary" onClick={openNew}>
          + Novo
        </button>
      </header>

      <div className="page__card">
        {loading ? (
          <p className="page__loading">Carregando...</p>
        ) : (
          <>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>E-mail</th>
                    <th>Telefone</th>
                    <th>CPF / CNPJ</th>
                    <th>Status</th>
                    <th className="data-table__actions-col">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {pageItems.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="data-table__empty">
                        Nenhum cliente cadastrado. Clique em Novo para adicionar.
                      </td>
                    </tr>
                  ) : (
                    pageItems.map((c) => (
                      <tr key={c.id}>
                        <td>{c.nome}</td>
                        <td>{c.email}</td>
                        <td>{c.telefone}</td>
                        <td><code>{c.documento}</code></td>
                        <td>
                          <span className={`badge ${c.ativo ? 'badge--success' : 'badge--muted'}`}>
                            {c.ativo ? 'Ativo' : 'Inativo'}
                          </span>
                        </td>
                        <td className="data-table__actions">
                          <button
                            type="button"
                            className="btn btn--sm btn--secondary"
                            onClick={() => openEdit(c)}
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className="btn btn--sm btn--danger"
                            onClick={() => handleDelete(c)}
                          >
                            Excluir
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <Pagination
              page={page}
              totalPages={totalPages}
              totalItems={clients.length}
              pageSize={PAGE_SIZE}
              onPageChange={setPage}
            />
          </>
        )}
      </div>

      <ClientFormModal
        open={modalOpen}
        client={editingClient}
        onClose={closeModal}
        onSave={handleSave}
      />
    </div>
  );
}

export default ClientesPage;