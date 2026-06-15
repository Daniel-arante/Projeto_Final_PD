import React, { useEffect, useState } from 'react';
import { Client, ClientFormData } from '../types/client';
import './ProductFormModal.css'; 

interface ClientFormModalProps {
  open: boolean;
  client: Client | null;
  onClose: () => void;
  onSave: (data: ClientFormData) => void;
}

const emptyForm: ClientFormData = {
  nome: '',
  email: '',
  telefone: '',
  documento: '',
  ativo: true,
};

function ClientFormModal({ open, client, onClose, onSave }: ClientFormModalProps) {
  const [form, setForm] = useState<ClientFormData>(emptyForm);

  useEffect(() => {
    if (client) {
      const { id: _id, ...data } = client;
      setForm(data);
    } else {
      setForm(emptyForm);
    }
  }, [client, open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="client-modal-title"
      >
        <h2 id="client-modal-title">{client ? 'Editar cliente' : 'Novo cliente'}</h2>
        <form className="modal__form" onSubmit={handleSubmit}>
          
          {/* Campo Nome */}
          <div className="field">
            <label className="field__label" htmlFor="cli-nome">
              Nome Completo
            </label>
            <input
              id="cli-nome"
              className="input"
              required
              placeholder="Ex: João Silva"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
            />
          </div>

          {/* Campo Email */}
          <div className="field">
            <label className="field__label" htmlFor="cli-email">
              E-mail
            </label>
            <input
              id="cli-email"
              className="input"
              type="email"
              required
              placeholder="Ex: joao@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          {/* Linha com Telefone e Documento lado a lado */}
          <div className="modal__row">
            <div className="field">
              <label className="field__label" htmlFor="cli-telefone">
                Telefone
              </label>
              <input
                id="cli-telefone"
                className="input"
                required
                placeholder="Ex: (11) 99999-9999"
                value={form.telefone}
                onChange={(e) => setForm({ ...form, telefone: e.target.value })}
              />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="cli-doc">
                CPF / CNPJ
              </label>
              <input
                id="cli-doc"
                className="input"
                required
                placeholder="000.000.000-00"
                value={form.documento}
                onChange={(e) => setForm({ ...form, documento: e.target.value })}
              />
            </div>
          </div>

          {/* Switch de Status Ativo */}
          <div className="field field--switch">
            <label className="switch">
              <input
                className="switch__input"
                type="checkbox"
                checked={form.ativo}
                onChange={(e) => setForm({ ...form, ativo: e.target.checked })}
              />
              <span className="switch__track">
                <span className="switch__thumb" />
              </span>
            </label>
            <span className="field__label field__label--inline">Cliente ativo</span>
          </div>

          {/* Botões de Ação */}
          <div className="modal__actions">
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn--primary">
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ClientFormModal;