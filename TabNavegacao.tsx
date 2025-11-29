import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';


import TelaPrincipal from '../telas/TelaPrincipal';
import TransacoesTela from '../telas/TransacoesTela';
import TelaStatus from '../telas/TelaStatus';
import CategoriasTelas from '../telas/CategoriasTelas';
import ConfiguracaoTela from '../telas/ConfiguracaoTela';

const Tab = createBottomTabNavigator();

export default function TabNavegacao() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#10B981',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOpacity: 0.05,
          shadowOffset: { width: 0, height: -2 },
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, focused }) => {
          let iconName: keyof typeof Feather.glyphMap;
          switch (route.name) {
            case 'Inicio': iconName = 'home'; break;
            case 'Extrato': iconName = 'list'; break;
            case 'Status': iconName = 'pie-chart'; break;
            case 'Categorias': iconName = 'tag'; break;
            case 'Configuracoes': iconName = 'settings'; break;
            default: iconName = 'circle';
          }
          return <Feather name={iconName} size={focused ? 24 : 22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Inicio" component={TelaPrincipal} options={{ tabBarLabel: 'Início' }} />
      <Tab.Screen name="Extrato" component={TransacoesTela} options={{ tabBarLabel: 'Extrato' }} />
      <Tab.Screen name="Status" component={TelaStatus} options={{ tabBarLabel: 'Status' }} />
      <Tab.Screen name="Categorias" component={CategoriasTelas} options={{ tabBarLabel: 'Categorias' }} />
      <Tab.Screen name="Configuracoes" component={ConfiguracaoTela} options={{ tabBarLabel: 'Ajustes' }} />
    </Tab.Navigator>
  );
}