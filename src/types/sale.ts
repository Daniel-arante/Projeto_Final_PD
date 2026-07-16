export interface Sale {
  id: string;
  cliente: string;
  data: string;
  valorTotal: number;
  status: 'pago' | 'pendente' | 'cancelado';
  metodoPagamento: string;
}