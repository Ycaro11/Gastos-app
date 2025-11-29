import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Transacao } from '../tipos/Transacao';
import { formatarMoeda, formatarData } from '../utilidades/formato';

type Props = {
  transacao: Transacao;
  aoEditar?: (t: Transacao) => void;
  aoExcluir?: (id: number) => void;
  aoPressionar?: (t: Transacao) => void;
};

export default function TransacaoItem({ transacao, aoEditar, aoExcluir, aoPressionar }: Props) {
  const eReceita = transacao.tipo === 'receita';
  const corDestaque = eReceita ? '#10B981' : '#EF4444';

  return (
    <TouchableOpacity 
      style={[styles.card, { borderLeftColor: corDestaque }]} 
      onPress={() => aoPressionar && aoPressionar(transacao)}
      activeOpacity={aoPressionar ? 0.7 : 1}
    >
      <View style={styles.infoContainer}>
        <Text style={styles.descricao} numberOfLines={1}>
          {transacao.descricao}
        </Text>
        <View style={styles.metaContainer}>
          <View style={styles.badgeCategoria}>
            <Feather name="tag" size={10} color="#4B5563" style={{ marginRight: 4 }} />
            <Text style={styles.meta}>{transacao.categoria}</Text>
          </View>
          <Text style={styles.data}>{formatarData(transacao.data)}</Text>
        </View>
      </View>

      <View style={styles.valoresContainer}>
        <Text style={[styles.valor, { color: corDestaque }]}>
          {eReceita ? '+' : '-'} {formatarMoeda(transacao.valor)}
        </Text>

        {(aoEditar || aoExcluir) && (
          <View style={styles.acoesContainer}>
            {aoEditar && (
              <TouchableOpacity onPress={() => aoEditar(transacao)} style={styles.botaoAcao}>
                <Feather name="edit-2" size={18} color="#6B7280" />
              </TouchableOpacity>
            )}
            {aoExcluir && (
              <TouchableOpacity onPress={() => aoExcluir(transacao.id)} style={[styles.botaoAcao, { marginLeft: 12 }]}>
                <Feather name="trash-2" size={18} color="#EF4444" />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 6,
    marginHorizontal: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoContainer: {
    flex: 1,
    marginRight: 10,
  },
  descricao: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginRight: 8,
  },
  meta: {
    fontSize: 11,
    color: '#4B5563',
    fontWeight: '500',
  },
  data: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  valoresContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  valor: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  acoesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  botaoAcao: {
    padding: 4,
  }
});