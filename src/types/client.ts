export interface Client {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  documento: string;
  ativo: boolean;
}

export interface ClientFormData {
  nome: string;
  email: string;
  telefone: string;
  documento: string;
  ativo: boolean;
}