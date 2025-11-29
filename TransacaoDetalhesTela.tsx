import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { useTransacoes } from '../contexto/TransacoesContexto';
import { RootStackParamList } from '../navegacao/AppNavegacao';
import { formatarMoeda, formatarDataHora } from '../utilidades/formato';

type DetalhesRouteProp = RouteProp<RootStackParamList, 'Detalhes'>;

export default function TransacaoDetalhesTela() {
  const navigation = useNavigation<any>();
  const route = useRoute<DetalhesRouteProp>();
  const { transacaoId } = route.params; 
  const { buscarPorId, remover } = useTransacoes();
  
  const transacao = buscarPorId(transacaoId);

  if (!transacao) {
    return (
      <View style={styles.containerCentro}>
        <Feather name="alert-circle" size={48} color="#9CA3AF" />
        <Text style={styles.textoErro}>Transação não encontrada.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.botaoVoltar}>
          <Text style={styles.textoBotaoVoltar}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const eReceita = transacao.tipo === 'receita';
  const corDestaque = eReceita ? '#10B981' : '#EF4444';

  const confirmarExclusao = () => {
    Alert.alert('Excluir Transação', 'Tem certeza?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: async () => { remover(transacao.id); navigation.goBack(); } }
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={[styles.iconeContainer, { backgroundColor: corDestaque + '20' }]}>
            <Feather name={eReceita ? "arrow-up" : "arrow-down"} size={32} color={corDestaque} />
          </View>
          <Text style={styles.tipoTexto}>{eReceita ? 'Recebimento' : 'Pagamento'}</Text>
          <Text style={[styles.valorTexto, { color: corDestaque }]}>{formatarMoeda(transacao.valor)}</Text>
        </View>
        <View style={styles.divisor} />
        <View style={styles.detalhesContainer}>
          <View style={styles.linhaDetalhe}><Text style={styles.label}>Descrição</Text><Text style={styles.valor}>{transacao.descricao}</Text></View>
          <View style={styles.linhaDetalhe}><Text style={styles.label}>Categoria</Text><View style={styles.badgeCategoria}><Feather name="tag" size={12} color="#4B5563" style={{ marginRight: 4 }} /><Text style={styles.textoCategoria}>{transacao.categoria}</Text></View></View>
          <View style={styles.linhaDetalhe}><Text style={styles.label}>Data</Text><Text style={styles.valor}>{formatarDataHora(transacao.data)}</Text></View>
        </View>
      </View>
      <View style={styles.acoesContainer}>
        <TouchableOpacity style={styles.botaoEditar} onPress={() => navigation.navigate('Editar', { transacaoId: transacao.id })}>
          <Feather name="edit-2" size={20} color="#FFF" />
          <Text style={styles.textoBotao}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botaoExcluir} onPress={confirmarExclusao}>
          <Feather name="trash-2" size={20} color="#EF4444" />
          <Text style={styles.textoBotaoExcluir}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#F9FAFB', alignItems: 'center' },
  containerCentro: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9FAFB' },
  card: { width: '100%', backgroundColor: '#FFF', borderRadius: 20, padding: 24, alignItems: 'center', elevation: 4 },
  cardHeader: { alignItems: 'center', marginBottom: 20 },
  iconeContainer: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  tipoTexto: { fontSize: 14, color: '#9CA3AF', textTransform: 'uppercase', fontWeight: '600', marginBottom: 4 },
  valorTexto: { fontSize: 36, fontWeight: '800' },
  divisor: { width: '100%', height: 1, backgroundColor: '#F3F4F6', marginBottom: 20 },
  detalhesContainer: { width: '100%' },
  linhaDetalhe: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  label: { fontSize: 14, color: '#9CA3AF', fontWeight: '500' },
  valor: { fontSize: 16, color: '#1F2937', fontWeight: '600', textAlign: 'right', maxWidth: '60%' },
  badgeCategoria: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  textoCategoria: { fontSize: 14, color: '#4B5563', fontWeight: '600' },
  acoesContainer: { flexDirection: 'row', marginTop: 24, width: '100%', justifyContent: 'space-between', gap: 12 },
  botaoEditar: { flex: 1, backgroundColor: '#3B82F6', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 12, elevation: 2 },
  textoBotao: { color: '#FFF', fontWeight: 'bold', marginLeft: 8, fontSize: 16 },
  botaoExcluir: { flex: 1, backgroundColor: '#FEF2F2', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 12, borderWidth: 1, borderColor: '#FECACA' },
  textoBotaoExcluir: { color: '#EF4444', fontWeight: 'bold', marginLeft: 8, fontSize: 16 },
  textoErro: { fontSize: 18, color: '#6B7280', marginTop: 12, marginBottom: 20 },
  botaoVoltar: { padding: 12 },
  textoBotaoVoltar: { color: '#3B82F6', fontSize: 16 },
});