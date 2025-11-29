import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function SobreTelas() {
  const ItemTecnologia = ({ nome, icone }: { nome: string, icone: keyof typeof Feather.glyphMap }) => (
    <View style={styles.itemTech}>
      <Feather name={icone} size={18} color="#10B981" />
      <Text style={styles.textoTech}>{nome}</Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.circuloIcone}><Feather name="pie-chart" size={48} color="#FFF" /></View>
        <Text style={styles.nomeApp}>Minhas Finanças</Text>
        <Text style={styles.versao}>Versão do Front-end</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.descricao}>Aplicativo de controle de gastos pessoais, focado na interface e experiência do usuário.</Text>
        <View style={styles.divisor} />
        <Text style={styles.tituloSecao}>Tecnologias Utilizadas</Text>
        <View style={styles.gridTech}>
          <ItemTecnologia nome="React Native" icone="smartphone" />
          <ItemTecnologia nome="Expo" icone="layers" />
          <ItemTecnologia nome="TypeScript" icone="code" />
          <ItemTecnologia nome="Context API" icone="refresh-cw" />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F9FAFB', padding: 24, alignItems: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 32, marginTop: 20 },
  circuloIcone: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#10B981', alignItems: 'center', justifyContent: 'center', marginBottom: 16, elevation: 4 },
  nomeApp: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
  versao: { fontSize: 14, color: '#9CA3AF', marginTop: 4 },
  card: { backgroundColor: '#FFF', borderRadius: 16, padding: 24, width: '100%', elevation: 2 },
  descricao: { fontSize: 16, color: '#4B5563', lineHeight: 24, textAlign: 'center' },
  divisor: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 20 },
  tituloSecao: { fontSize: 14, fontWeight: '700', color: '#1F2937', marginBottom: 16, textTransform: 'uppercase', textAlign: 'center' },
  gridTech: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 },
  itemTech: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0FDF4', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, borderWidth: 1, borderColor: '#DCFCE7' },
  textoTech: { marginLeft: 8, color: '#065F46', fontWeight: '600', fontSize: 12 },
});