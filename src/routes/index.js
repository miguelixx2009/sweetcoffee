import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import LoginScreen from '../LoginScreen';
import CadastroScreen from '../CadastroScreen';
import HomeScreen from '../TabuleiroMerge';

const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <Stack.Navigator
      initialRouteName="CadastroScreen"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0284C7', 
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name="CadastroScreen"
        component={CadastroScreen}
        options={{ title: 'Cadastro de Usuário', headerShown: false }}
      />

       <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ headerShown: false }} // Oculta o cabeçalho para a tela de cadastro
      />
 
      <Stack.Screen
        name="Login"
        component={LoginScreen }
        options={{ headerShown: false ,
          headerTitle: () => (
            <View style={styles.headerTituloContainer}> 
              <Ionicons name="lock-closed-outline" size={20} color="#FFFFFF" />
              <Text style={styles.headerTexto}>Área de Login</Text>
            </View>
          ),
        }}
      />


    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  headerTituloContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTexto: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerAcoes: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBotao: {
    padding: 6,
    marginLeft: 8,
  },
  iconeAsset: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
});