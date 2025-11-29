import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // <--- IMPORTANTE

import { useTransacoes } from '../contexto/TransacoesContexto';
import TransacaoItem from '../componentes/TransacaoItem';
import { RootStackParamList } from '../navegacao/AppNavegacao';
import { formatarMoeda } from '../utilidades/formato';

type HomeScreenProp = NativeStackNavigationProp<RootStackParamList, 'Adicionar'>;

export default function TelaPrincipal() {
  const navigation = useNavigation<HomeScreenProp>();
  const { saldoTotal, totalReceitas, totalDespesas, transacoes } = useTransacoes();
  
  const insets = useSafeAreaInsets();

  const ultimasTransacoes = [...transacoes].reverse().slice(0, 5);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.saudacao}>Olá, Neymar Jr</Text>
            <Text style={styles.mensagemBemVindo}>Bem-vindo de volta</Text>
          </View>
          <TouchableOpacity 
            style={styles.botaoPerfil}
            onPress={() => navigation.navigate('Perfil' as any)}
          >
            <Feather name="user" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.cardSaldo}>
          <Text style={styles.tituloSaldo}>Saldo Total</Text>
          <Text style={styles.valorSaldo}>{formatarMoeda(saldoTotal)}</Text>
          
          <View style={styles.resumoContainer}>
            <View style={styles.resumoItem}>
              <View style={[styles.iconeResumo, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                <Feather name="arrow-up-circle" size={18} color="#D1FAE5" />
              </View>
              <View>
                <Text style={styles.labelResumo}>Receitas</Text>
                <Text style={styles.valorResumo}>{formatarMoeda(totalReceitas)}</Text>
              </View>
            </View>
            <View style={styles.resumoItem}>
              <View style={[styles.iconeResumo, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                <Feather name="arrow-down-circle" size={18} color="#FECACA" />
              </View>
              <View>
                <Text style={styles.labelResumo}>Despesas</Text>
                <Text style={styles.valorResumo}>{formatarMoeda(totalDespesas)}</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.secaoHeader}>
          <Text style={styles.secaoTitulo}>Últimas Movimentações</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Principal', { screen: 'Extrato' } as any)}>
            <Text style={styles.linkVerTodos}>Ver todas</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 80 }} showsVerticalScrollIndicator={false}>
          {ultimasTransacoes.length === 0 ? (
            <View style={styles.vazioContainer}>
              <Feather name="clipboard" size={48} color="#D1D5DB" />
              <Text style={styles.textoVazio}>Nenhuma transação recente</Text>
            </View>
          ) : (
            ultimasTransacoes.map((item) => (
              <TransacaoItem 
                key={item.id} 
                transacao={item} 
                aoPressionar={(t) => navigation.navigate('Detalhes', { transacaoId: t.id })}
              />
            ))
          )}
        </ScrollView>
      </View>

      <TouchableOpacity 
        style={styles.fab} 
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Adicionar')}
      >
        <Feather name="plus" size={28} color="#FFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { 
    backgroundColor: '#059669',
    paddingHorizontal: 20, 
    paddingBottom: 30, 
    borderBottomLeftRadius: 24, 
    borderBottomRightRadius: 24, 
    elevation: 4, 
    shadowColor: '#059669' 
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  saudacao: { color: '#D1FAE5', fontSize: 14 },
  mensagemBemVindo: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  botaoPerfil: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  cardSaldo: { marginTop: 10 },
  tituloSaldo: { color: '#D1FAE5', fontSize: 14, marginBottom: 4 },
  valorSaldo: { color: '#FFF', fontSize: 36, fontWeight: '800', marginBottom: 20 },
  resumoContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  resumoItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 10, width: '48%' },
  iconeResumo: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  labelResumo: { color: '#D1FAE5', fontSize: 12 },
  valorResumo: { color: '#FFF', fontSize: 14, fontWeight: '700' },
  body: { flex: 1, paddingHorizontal: 20, marginTop: 20 },
  secaoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  secaoTitulo: { fontSize: 18, fontWeight: '700', color: '#1F2937' },
  linkVerTodos: { color: '#059669', fontWeight: '600', fontSize: 14 },
  vazioContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 50 },
  textoVazio: { color: '#9CA3AF', marginTop: 10 },
  fab: { position: 'absolute', bottom: 24, right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: '#059669', alignItems: 'center', justifyContent: 'center', elevation: 8, shadowColor: '#059669', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 4 },
});