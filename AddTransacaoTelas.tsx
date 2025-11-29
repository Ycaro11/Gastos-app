import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, Keyboard, TouchableWithoutFeedback, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { useTransacoes } from '../contexto/TransacoesContexto';

export default function AddTransacaoTelas() {
  const navigation = useNavigation();
  const { adicionar } = useTransacoes();

  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipo, setTipo] = useState<'receita' | 'despesa'>('despesa');
  const [categoria, setCategoria] = useState('');

  const corAtiva = tipo === 'receita' ? '#10B981' : '#EF4444';

  const salvar = async () => {
    if (!descricao.trim() || !valor.trim()) {
      Alert.alert('Atenção', 'Por favor, informe uma descrição e um valor.');
      return;
    }
    const valorNumerico = parseFloat(valor.replace(',', '.'));
    if (isNaN(valorNumerico)) {
      Alert.alert('Erro', 'Valor inválido.');
      return;
    }
    adicionar({
      descricao,
      valor: valorNumerico,
      tipo,
      categoria: categoria || 'Geral',
      data: new Date(),
    });
    navigation.goBack();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
        <View style={styles.seletorContainer}>
          <TouchableOpacity style={[styles.botaoTipo, tipo === 'receita' && { backgroundColor: '#10B98120', borderColor: '#10B981' }]} onPress={() => setTipo('receita')}>
            <Feather name="arrow-up-circle" size={20} color={tipo === 'receita' ? '#10B981' : '#9CA3AF'} />
            <Text style={[styles.textoTipo, { color: tipo === 'receita' ? '#10B981' : '#6B7280' }]}>Receita</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.botaoTipo, tipo === 'despesa' && { backgroundColor: '#EF444420', borderColor: '#EF4444' }]} onPress={() => setTipo('despesa')}>
            <Feather name="arrow-down-circle" size={20} color={tipo === 'despesa' ? '#EF4444' : '#9CA3AF'} />
            <Text style={[styles.textoTipo, { color: tipo === 'despesa' ? '#EF4444' : '#6B7280' }]}>Despesa</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Valor</Text>
          <View style={[styles.inputContainer, { borderColor: corAtiva }]}>
            <Text style={[styles.prefixo, { color: corAtiva }]}>R$</Text>
            <TextInput value={valor} onChangeText={setValor} keyboardType="numeric" style={styles.inputGrande} placeholder="0,00" placeholderTextColor="#D1D5DB" />
          </View>
          <View style={styles.inputWrapper}>
            <Feather name="type" size={20} color="#9CA3AF" style={styles.iconeInput} />
            <TextInput placeholder="Descrição (ex: Almoço)" value={descricao} onChangeText={setDescricao} style={styles.input} />
          </View>
          <View style={styles.inputWrapper}>
            <Feather name="tag" size={20} color="#9CA3AF" style={styles.iconeInput} />
            <TextInput placeholder="Categoria (ex: Alimentação)" value={categoria} onChangeText={setCategoria} style={styles.input} />
          </View>
        </View>

        <TouchableOpacity style={[styles.botaoSalvar, { backgroundColor: corAtiva }]} onPress={salvar} activeOpacity={0.8}>
          <Text style={styles.textoSalvar}>Salvar Transação</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 20, justifyContent: 'flex-start' },
  seletorContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  botaoTipo: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, backgroundColor: '#FFFFFF', marginHorizontal: 4 },
  textoTipo: { marginLeft: 8, fontWeight: '600', fontSize: 16 },
  form: { marginBottom: 24 },
  label: { fontSize: 14, color: '#6B7280', marginBottom: 8, fontWeight: '500' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 2, borderColor: '#E5E7EB', marginBottom: 24, paddingBottom: 4 },
  prefixo: { fontSize: 24, fontWeight: 'bold', marginRight: 8 },
  inputGrande: { fontSize: 32, fontWeight: 'bold', color: '#1F2937', flex: 1 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 14, marginBottom: 12, borderWidth: 1, borderColor: '#E5E7EB' },
  iconeInput: { marginRight: 10 },
  input: { flex: 1, fontSize: 16, color: '#374151' },
  botaoSalvar: { paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 'auto', elevation: 2 },
  textoSalvar: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});