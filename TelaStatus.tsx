import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { Feather } from '@expo/vector-icons';
import { useTransacoes } from '../contexto/TransacoesContexto';
import { formatarMoeda } from '../utilidades/formato';

const { width } = Dimensions.get('window');

export default function TelaStatus() {
  const { totalReceitas, totalDespesas, saldoTotal } = useTransacoes();

  const dadosGrafico = [
    { value: totalReceitas, label: 'Entradas', frontColor: '#10B981' },
    { value: totalDespesas, label: 'Saídas', frontColor: '#EF4444' },
  ];

  const taxaEconomia = totalReceitas > 0 ? Math.max(0, ((totalReceitas - totalDespesas) / totalReceitas) * 100).toFixed(0) : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.tituloPagina}>Status Financeiro</Text>
      <View style={styles.gridResumo}>
        <View style={[styles.card, { borderLeftColor: '#10B981' }]}>
          <Text style={styles.labelCard}>Entradas</Text>
          <Text style={[styles.valorCard, { color: '#10B981' }]}>{formatarMoeda(totalReceitas)}</Text>
        </View>
        <View style={[styles.card, { borderLeftColor: '#EF4444' }]}>
          <Text style={styles.labelCard}>Saídas</Text>
          <Text style={[styles.valorCard, { color: '#EF4444' }]}>{formatarMoeda(totalDespesas)}</Text>
        </View>
      </View>
      <View style={styles.cardSaldo}>
        <View>
          <Text style={styles.labelSaldo}>Balanço Geral</Text>
          <Text style={styles.valorSaldo}>{formatarMoeda(saldoTotal)}</Text>
        </View>
        <View style={styles.badgeEconomia}>
          <Feather name="pie-chart" size={16} color="#FFF" />
          <Text style={styles.textoEconomia}>{taxaEconomia}% Econ.</Text>
        </View>
      </View>
      <View style={styles.chartWrapper}>
        <Text style={styles.subtitulo}>Comparativo Mensal</Text>
        {totalReceitas === 0 && totalDespesas === 0 ? (
          <View style={styles.vazioContainer}><Text style={styles.textoVazio}>Sem dados para o gráfico</Text></View>
        ) : (
          <BarChart data={dadosGrafico} barWidth={60} spacing={40} roundedTop hideRules xAxisThickness={0} yAxisThickness={0} yAxisTextStyle={{ color: '#9CA3AF' }} noOfSections={4} maxValue={Math.max(totalReceitas, totalDespesas) * 1.2 || 100} isAnimated width={width - 80} height={220} initialSpacing={20} />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 20 },
  tituloPagina: { fontSize: 24, fontWeight: 'bold', color: '#1F2937', marginBottom: 20 },
  gridResumo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  card: { width: '48%', backgroundColor: '#FFF', borderRadius: 12, padding: 16, borderLeftWidth: 4, elevation: 2 },
  labelCard: { fontSize: 12, color: '#6B7280', fontWeight: '600', textTransform: 'uppercase', marginBottom: 4 },
  valorCard: { fontSize: 16, fontWeight: 'bold' },
  cardSaldo: { backgroundColor: '#374151', borderRadius: 16, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, elevation: 4 },
  labelSaldo: { color: '#D1D5DB', fontSize: 14 },
  valorSaldo: { color: '#FFF', fontSize: 28, fontWeight: 'bold', marginTop: 4 },
  badgeEconomia: { backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, flexDirection: 'row', alignItems: 'center', gap: 6 },
  textoEconomia: { color: '#FFF', fontWeight: '600', fontSize: 12 },
  chartWrapper: { backgroundColor: '#FFF', borderRadius: 16, padding: 20, elevation: 2, alignItems: 'center' },
  subtitulo: { fontSize: 16, fontWeight: '700', color: '#374151', alignSelf: 'flex-start', marginBottom: 20 },
  vazioContainer: { height: 150, justifyContent: 'center', alignItems: 'center' },
  textoVazio: { color: '#9CA3AF' }
});