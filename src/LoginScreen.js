import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert, ImageBackground} from 'react-native';
import { autenticarUsuarioFirestore } from '../firebaseDb';

export default function LoginScreen({ navigation }) {
  // 1. Estados para capturar os dados digitados
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');

  // 2. Função de Login com consulta ao Banco de Dados
  async function handleLogin() {
    // Validação de campos vazios
    if (nome.trim() === '' || senha.trim() === '') {
      Alert.alert('Aviso', 'Por favor, informe o nome e a senha.');
      return;
    }

    try {
      // Consulta o Firestore para verificar se existe um registro com esse nome e senha
      const usuarioEncontrado = await autenticarUsuarioFirestore(nome, senha);

      if (usuarioEncontrado) {
        // Se encontrou no banco, avança para a Home passando os dados do usuário
        Alert.alert('Sucesso', `Bem-vindo(a), ${usuarioEncontrado.nome}!`);
        
        // Navega limpando o formulário e envia o objeto do usuário para a Home
        setNome('');
        setSenha('');
        navigation.navigate('HomeScreen', { usuario: usuarioEncontrado });
      } else {
        Alert.alert('Erro de Autenticação', 'Nome ou senha incorretos.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Ocorreu um erro ao consultar o banco de dados.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Faça o Login</Text>
      <Text style={styles.subtitulo}>Informe suas credenciais para acessar</Text>
      <ImageBackground
      source={require('../assets/fundoAtual.jpg')}
      style={styles.background}
      resizeMode="cover"
    ></ImageBackground>

      <View style>
        <Text style={styles.label}>Nome🧁</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          placeholderTextColor="#94A3B8"
          autoCapitalize="none"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>Senha🍭</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />



      </View>
  
      {/* Botão Principal de Login */}
      <TouchableOpacity style={styles.botao} onPress={handleLogin}>
        <Text style={styles.textoBotao}>Entrar</Text>
      </TouchableOpacity>

      {/* Botão Secundário para criar conta */}
      <TouchableOpacity 
        style={styles.botaoCriarConta} 
        onPress={() => navigation.navigate('CadastroScreen')}
      >
        <Text style={styles.textoCriarConta}>Não tem uma conta? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#c65aa7dd',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 14,
    color: '#244a80',
    textAlign: 'center',
    marginBottom: 24,
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  input: {
    height: 48,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 12,
  },
  botao: {
    height: 48,
    backgroundColor: '#da499d',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoCriarConta: {
    alignItems: 'center',
    padding: 8,
  },
  textoCriarConta: {
    color: '#e686cf',
    fontSize: 14,
    fontWeight: '600',
  },

  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  }
});