import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { Transacao, NovaTransacao } from '../tipos/Transacao';


const dadosIniciais: Transacao[] = [
  { id: 1, descricao: 'Salário da prefeitura', valor: 5000, tipo: 'receita', categoria: 'Salário', data: new Date() },
  { id: 2, descricao: 'Aluguel do barraco', valor: 1500, tipo: 'despesa', categoria: 'Moradia', data: new Date() },
  { id: 3, descricao: 'Compras do estoque de comida', valor: 450.50, tipo: 'despesa', categoria: 'Alimentação', data: new Date() },
];

type ContextoTransacoesType = {
  transacoes: Transacao[];
  totalReceitas: number;
  totalDespesas: number;
  saldoTotal: number;
  adicionar: (t: NovaTransacao) => void;
  editar: (t: Transacao) => void;
  remover: (id: number) => void;
  buscarPorId: (id: number) => Transacao | undefined;
};

const ContextoTransacoes = createContext<ContextoTransacoesType | undefined>(undefined);

export const ProvedorTransacoes: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transacoes, setTransacoes] = useState<Transacao[]>(dadosIniciais);

  
  const gerarId = () => {
    if (transacoes.length === 0) return 1;
    return Math.max(...transacoes.map(t => t.id)) + 1;
  };

  const adicionar = (t: NovaTransacao) => {
    const novaTransacao = { ...t, id: gerarId() };
    setTransacoes(prev => [novaTransacao, ...prev]);
  };

  const editar = (transacaoAtualizada: Transacao) => {
    setTransacoes(prev => prev.map(t => t.id === transacaoAtualizada.id ? transacaoAtualizada : t));
  };

  const remover = (id: number) => {
    setTransacoes(prev => prev.filter(t => t.id !== id));
  };

  const buscarPorId = (id: number) => transacoes.find(t => t.id === id);

  
  const { totalReceitas, totalDespesas, saldoTotal } = useMemo(() => {
    const receitas = transacoes
      .filter(t => t.tipo === 'receita')
      .reduce((acc, t) => acc + t.valor, 0);

    const despesas = transacoes
      .filter(t => t.tipo === 'despesa')
      .reduce((acc, t) => acc + t.valor, 0);

    return {
      totalReceitas: receitas,
      totalDespesas: despesas,
      saldoTotal: receitas - despesas
    };
  }, [transacoes]);

  return (
    <ContextoTransacoes.Provider
      value={{
        transacoes,
        totalReceitas,
        totalDespesas,
        saldoTotal,
        adicionar,
        editar,
        remover,
        buscarPorId,
      }}
    >
      {children}
    </ContextoTransacoes.Provider>
  );
};

export const useTransacoes = () => {
  const context = useContext(ContextoTransacoes);
  if (!context) throw new Error('useTransacoes deve ser usado dentro de um ProvedorTransacoes');
  return context;
};