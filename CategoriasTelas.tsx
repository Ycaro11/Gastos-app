import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { Feather } from '@expo/vector-icons';

type CategoriaDef = { id: string; nome: string; icone: keyof typeof Feather.glyphMap; cor: string; };
const categoriasPadrao: CategoriaDef[] = [
  { id: '1', nome: 'Alimentação', icone: 'coffee', cor: '#F59E0B' },
  { id: '2', nome: 'Transporte', icone: 'map-pin', cor: '#3B82F6' },
  { id: '3', nome: 'Lazer', icone: 'smile', cor: '#EC4899' },
  { id: '4', nome: 'Moradia', icone: 'home', cor: '#8B5CF6' },
  { id: '5', nome: 'Saúde', icone: 'activity', cor: '#EF4444' },
  { id: '6', nome: 'Salário', icone: 'dollar-sign', cor: '#10B981' },
  { id: '7', nome: 'Outros', icone: 'grid', cor: '#6B7280' },
];
const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

export default function CategoriasTelas() {
  const renderizarItem = ({ item }: { item: CategoriaDef }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.7}>
      <View style={[styles.iconeContainer, { backgroundColor: item.cor + '20' }]}>
        <Feather name={item.icone} size={24} color={item.cor} />
      </View>
      <Text style={styles.textoCategoria}>{item.nome}</Text>
    </TouchableOpacity>
  );
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Categorias</Text>
        <Text style={styles.subtitulo}>Gerencie suas categorias de gastos</Text>
      </View>
      <FlatList data={categoriasPadrao} keyExtractor={(item) => item.id} renderItem={renderizarItem} numColumns={2} columnWrapperStyle={styles.colunaGrid} contentContainerStyle={styles.listaContent} showsVerticalScrollIndicator={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
  subtitulo: { fontSize: 14, color: '#9CA3AF', marginTop: 4 },
  listaContent: { padding: 16 },
  colunaGrid: { justifyContent: 'space-between' },
  card: { width: cardWidth, backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 16, alignItems: 'center', justifyContent: 'center', elevation: 2 },
  iconeContainer: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  textoCategoria: { fontSize: 16, fontWeight: '600', color: '#374151' },
});