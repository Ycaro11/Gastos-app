import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';

export default function ConfiguracaoTela() {
  const navigation = useNavigation<any>();
  const [notificacoesAtivas, setNotificacoesAtivas] = useState(true);

  const OpcaoMenu = ({ icone, titulo, aoPressionar, corIcone = '#6B7280', destaque = false }: any) => (
    <TouchableOpacity style={styles.opcaoContainer} onPress={aoPressionar} activeOpacity={0.7}>
      <View style={styles.ladoEsquerdo}>
        <View style={[styles.iconeFundo, { backgroundColor: corIcone + '15' }]}>
          <Feather name={icone} size={20} color={corIcone} />
        </View>
        <Text style={[styles.textoOpcao, destaque && { color: '#EF4444' }]}>{titulo}</Text>
      </View>
      {!destaque && <Feather name="chevron-right" size={20} color="#D1D5DB" />}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.tituloSecao}>Geral</Text>
      <View style={styles.secaoCard}>
        <View style={styles.opcaoContainer}>
          <View style={styles.ladoEsquerdo}>
            <View style={[styles.iconeFundo, { backgroundColor: '#3B82F615' }]}><Feather name="bell" size={20} color="#3B82F6" /></View>
            <Text style={styles.textoOpcao}>Notificações</Text>
          </View>
          <Switch value={notificacoesAtivas} onValueChange={setNotificacoesAtivas} trackColor={{ false: '#D1D5DB', true: '#10B981' }} thumbColor={'#fff'} />
        </View>
      </View>
      <Text style={styles.tituloSecao}>Informações</Text>
      <View style={styles.secaoCard}>
        <OpcaoMenu icone="info" titulo="Sobre o Aplicativo" corIcone="#8B5CF6" aoPressionar={() => navigation.navigate('Sobre')} />
      </View>
      <View style={[styles.secaoCard, { marginTop: 20 }]}>
        <OpcaoMenu icone="log-out" titulo="Resetar Dados" corIcone="#EF4444" destaque={true} aoPressionar={() => Alert.alert('Resetar', 'Isso apagará os dados da memória.')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 20 },
  tituloSecao: { fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 8, marginLeft: 4, textTransform: 'uppercase' },
  secaoCard: { backgroundColor: '#FFF', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 8, marginBottom: 24, elevation: 1 },
  opcaoContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 },
  ladoEsquerdo: { flexDirection: 'row', alignItems: 'center' },
  iconeFundo: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  textoOpcao: { fontSize: 16, color: '#374151', fontWeight: '500' },
});