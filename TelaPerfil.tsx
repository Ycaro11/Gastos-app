import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function TelaPerfil() {
  const navigation = useNavigation();
  const [nome, setNome] = useState('Neymar Jr');
  const [email, setEmail] = useState('Enejota11@gmail.com');
  const [meta, setMeta] = useState('1562.38');

  const salvarPerfil = () => {
    Alert.alert('Sucesso', 'Perfil atualizado com sucesso!');
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Feather name="user" size={48} color="#FFF" />
          <TouchableOpacity style={styles.btnEditarFoto}>
            <Feather name="camera" size={16} color="#FFF" />
          </TouchableOpacity>
        </View>
        <Text style={styles.nomeHeader}>{nome}</Text>
        <Text style={styles.emailHeader}>{email}</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Nome Completo</Text>
        <TextInput 
          style={styles.input} 
          value={nome} 
          onChangeText={setNome} 
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput 
          style={styles.input} 
          value={email} 
          onChangeText={setEmail} 
          keyboardType="email-address"
        />

        <Text style={styles.label}>Meta de Economia Mensal (R$)</Text>
        <TextInput 
          style={styles.input} 
          value={meta} 
          onChangeText={setMeta} 
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.btnSalvar} onPress={salvarPerfil}>
          <Text style={styles.txtSalvar}>Salvar Alterações</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.tituloStats}>Minhas Conquistas</Text>
        <View style={styles.rowStats}>
          <View style={styles.cardStat}>
            <Feather name="award" size={24} color="#F59E0B" />
            <Text style={styles.valorStat}>7</Text>
            <Text style={styles.descStat}>Meses no Azul</Text>
          </View>
          <View style={styles.cardStat}>
            <Feather name="check-circle" size={24} color="#10B981" />
            <Text style={styles.valorStat}>111</Text>
            <Text style={styles.descStat}>Transações</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { alignItems: 'center', backgroundColor: '#059669', paddingVertical: 40, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  avatarContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center', marginBottom: 16, position: 'relative' },
  btnEditarFoto: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#10B981', padding: 8, borderRadius: 20, borderWidth: 2, borderColor: '#FFF' },
  nomeHeader: { fontSize: 22, fontWeight: 'bold', color: '#FFF' },
  emailHeader: { fontSize: 14, color: '#D1FAE5', marginTop: 4 },
  formContainer: { padding: 24, marginTop: -20, backgroundColor: '#FFF', marginHorizontal: 20, borderRadius: 16, elevation: 4 },
  label: { fontSize: 14, color: '#6B7280', marginBottom: 6, fontWeight: '600' },
  input: { backgroundColor: '#F3F4F6', borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 16, color: '#1F2937' },
  btnSalvar: { backgroundColor: '#059669', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  txtSalvar: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  statsContainer: { padding: 24 },
  tituloStats: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', marginBottom: 16 },
  rowStats: { flexDirection: 'row', justifyContent: 'space-between' },
  cardStat: { width: '48%', backgroundColor: '#FFF', padding: 16, borderRadius: 12, alignItems: 'center', elevation: 2 },
  valorStat: { fontSize: 20, fontWeight: 'bold', marginTop: 8, color: '#1F2937' },
  descStat: { fontSize: 12, color: '#6B7280', marginTop: 2 },
});