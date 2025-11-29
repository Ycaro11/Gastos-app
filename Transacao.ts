export type TipoTransacao = 'receita' | 'despesa';

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  categoria: string;
  data: string | Date;
}

export type NovaTransacao = Omit<Transacao, 'id'>;