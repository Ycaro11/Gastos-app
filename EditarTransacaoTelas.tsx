import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, Keyboard, TouchableWithoutFeedback, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { useTransacoes } from '../contexto/TransacoesContexto';
import { RootStackParamList } from '../navegacao/AppNavegacao';

type EditarScreenRouteProp = RouteProp<RootStackParamList, 'Editar'>;

export default function EditarTransacao() {
  const navigation = useNavigation();
  const route = useRoute<EditarScreenRouteProp>();
  const { transacaoId } = route.params;
  const { buscarPorId, editar } = useTransacoes();
  
  const transacaoAtual = buscarPorId(transacaoId);

  if (!transacaoAtual) {
    navigation.goBack();
    return null;
  }

  const [descricao, setDescricao] = useState(transacaoAtual.descricao);
  const [valor, setValor] = useState(String(transacaoAtual.valor));
  const [tipo, setTipo] = useState<'receita' | 'despesa'>(transacaoAtual.tipo);
  const [categoria, setCategoria] = useState(transacaoAtual.categoria);

  const corAtiva = tipo === 'receita' ? '#10B981' : '#EF4444';

  const salvarAlteracoes = () => {
    if (!descricao.trim() || !valor.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    const valorNumerico = parseFloat(valor.replace(',', '.'));
    if (isNaN(valorNumerico)) {
      Alert.alert('Erro', 'Valor inválido.');
      return;
    }
    editar({
      id: transacaoAtual.id,
      descricao,
      valor: valorNumerico,
      tipo,
      categoria,
      data: transacaoAtual.data,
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
            <TextInput value={valor} onChangeText={setValor} keyboardType="numeric" style={styles.inputGrande} />
          </View>
          <View style={styles.inputWrapper}>
            <Feather name="type" size={20} color="#9CA3AF" style={styles.iconeInput} />
            <TextInput placeholder="Descrição" value={descricao} onChangeText={setDescricao} style={styles.input} />
          </View>
          <View style={styles.inputWrapper}>
            <Feather name="tag" size={20} color="#9CA3AF" style={styles.iconeInput} />
            <TextInput placeholder="Categoria" value={categoria} onChangeText={setCategoria} style={styles.input} />
          </View>
        </View>
        <TouchableOpacity style={[styles.botaoSalvar, { backgroundColor: corAtiva }]} onPress={salvarAlteracoes}>
          <Text style={styles.textoSalvar}>Salvar Alterações</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 20 },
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