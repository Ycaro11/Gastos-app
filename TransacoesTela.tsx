import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { useTransacoes } from '../contexto/TransacoesContexto';
import TransacaoItem from '../componentes/TransacaoItem';

export default function TransacoesTela() {
  const navigation = useNavigation<any>();
  const { transacoes, remover } = useTransacoes();
  const [busca, setBusca] = useState('');

  const transacoesFiltradas = transacoes.filter((t) => 
    t.descricao.toLowerCase().includes(busca.toLowerCase()) ||
    t.categoria.toLowerCase().includes(busca.toLowerCase())
  );

  const renderItem = ({ item }: { item: any }) => (
    <TransacaoItem 
      transacao={item}
      aoPressionar={(t) => navigation.navigate('Detalhes', { transacaoId: t.id })}
      aoEditar={(t) => navigation.navigate('Editar', { transacaoId: t.id })}
      aoExcluir={(id) => remover(id)}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Extrato Completo</Text>
        <View style={styles.inputContainer}>
          <Feather name="search" size={20} color="#9CA3AF" style={{ marginRight: 8 }} />
          <TextInput placeholder="Buscar transação..." placeholderTextColor="#9CA3AF" value={busca} onChangeText={setBusca} style={styles.input} />
          {busca.length > 0 && (
            <TouchableOpacity onPress={() => { setBusca(''); Keyboard.dismiss(); }}>
              <Feather name="x" size={18} color="#6B7280" />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <FlatList
        data={transacoesFiltradas}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listaContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.vazioContainer}>
            <Feather name="list" size={40} color="#D1D5DB" />
            <Text style={styles.vazioTexto}>{busca ? 'Nenhum resultado.' : 'Nenhuma transação.'}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10, backgroundColor: '#F9FAFB' },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#1F2937', marginBottom: 16 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderColor: '#E5E7EB' },
  input: { flex: 1, fontSize: 16, color: '#374151' },
  listaContent: { padding: 20, paddingBottom: 100 },
  vazioContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 60 },
  vazioTexto: { color: '#6B7280', fontSize: 16, marginTop: 10 },
});