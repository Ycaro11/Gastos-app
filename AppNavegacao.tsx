import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavegacao from './TabNavegacao';
import AddTransacaoTelas from '../telas/AddTransacaoTelas';
import EditarTransacao from '../telas/EditarTransacaoTelas';
import TransacaoDetalhesTela from '../telas/TransacaoDetalhesTela';
import SobreTelas from '../telas/SobreTelas';
import TelaPerfil from '../telas/TelaPerfil';

export type RootStackParamList = {
  Principal: undefined;
  Adicionar: undefined;
  Editar: { transacaoId: number };
  Detalhes: { transacaoId: number };
  Sobre: undefined;
  Perfil: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavegacao() {
  return (
    <Stack.Navigator
      initialRouteName="Principal"
      screenOptions={{
        headerStyle: { backgroundColor: '#F9FAFB' },
        headerTintColor: '#1F2937',
        headerTitleStyle: { fontWeight: '600' },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: '#F9FAFB' },
      }}
    >
      <Stack.Screen 
        name="Principal" 
        component={TabNavegacao} 
        options={{ headerShown: false }} 
      />

      <Stack.Group screenOptions={{ presentation: 'modal', animation: 'slide_from_bottom' }}>
        <Stack.Screen 
          name="Adicionar" 
          component={AddTransacaoTelas} 
          options={{ title: 'Nova Transação' }} 
        />
        <Stack.Screen 
          name="Editar" 
          component={EditarTransacao} 
          options={{ title: 'Editar Transação' }} 
        />
      </Stack.Group>

      <Stack.Screen 
        name="Detalhes" 
        component={TransacaoDetalhesTela} 
        options={{ title: 'Detalhes da Transação' }} 
      />
      <Stack.Screen 
        name="Sobre" 
        component={SobreTelas} 
        options={{ title: 'Sobre o App' }} 
      />
      <Stack.Screen  
        name="Perfil" 
        component={TelaPerfil} 
        options={{ title: 'Meu Perfil' }} 
      />
    </Stack.Navigator>
  );
}