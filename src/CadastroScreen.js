import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  ScrollView,
  ActivityIndicator
} from 'react-native';

import { cadastrarUsuarioFirestore as cadastrarUsuario } from '../firebaseDb';

export default function CadastroScreen({ navigation }) {
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [idade, setIdade] = useState('');
  const [nome, setNome] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function handleCadastro() {
    if (!senha.trim() || !nome.trim() || !confirmarSenha.trim() || !idade.trim()) {
      Alert.alert('Aviso', 'Por favor, preencha todos os campos.');
      return;
    }

    const idadeNumero = Number(idade);
    if (isNaN(idadeNumero) || idadeNumero <= 0) {
      Alert.alert('Aviso', 'Por favor, digite uma idade válida.');
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Erro', 'As senhas digitadas não coincidem.');
      return;
    }

    setSalvando(true);

    try {
      await cadastrarUsuario(nome.trim(), senha, idadeNumero);

      Alert.alert('Sucesso', 'Conta cadastrada no Firestore com sucesso!', [
        { text: 'Ir para Login', onPress: () => navigation.navigate('Login') }
      ]);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível salvar o usuário no banco de dados.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <Text style={styles.titulo}>Criar Nova Conta</Text>
      <Text style={styles.subtitulo}>Preencha os dados abaixo para se cadastrar</Text>

      {/* Corrigido: styles.card no lugar de styles.cadastro */}
      <View style={styles.card}>
        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="João, Maria, etc."
          placeholderTextColor="#94A3B8"
          value={nome}
          onChangeText={setNome}
          editable={!salvando}
        />

        {/* Removida a barra "/" solta que causava erro de renderização */}

        <Text style={styles.label}>Idade</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite a sua idade"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={idade}
          onChangeText={setIdade}
          editable={!salvando}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Crie uma senha"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
          editable={!salvando}
        />

        <Text style={styles.label}>Confirmar Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite a senha novamente"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
          editable={!salvando}
        />
      </View>

      <TouchableOpacity 
        style={[styles.botao, salvando && styles.botaoDesabilitado]} 
        onPress={handleCadastro}
        disabled={salvando}
      >
        {salvando ? (
          <ActivityIndicator color="#faf5f5" size="small" />
        ) : (
          <Text style={styles.textoBotao}>CADASTRAR</Text>
        )}
      </TouchableOpacity>

      {/* Corrigido: navega para 'Login' em vez de 'cadastro' */}
      <TouchableOpacity 
        style={styles.botaoVoltar} 
        onPress={() => navigation.navigate('Login')}
        disabled={salvando}
      >
        <Text style={styles.textoBotaoVoltar}>Já tem uma conta? Faça Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#f7d2f4',
    paddingHorizontal: 16,
    paddingVertical: 24,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e19fe1',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 24,
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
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
    color: '#041742',
    marginBottom: 16,
  },
  botao: {
    height: 48,
    backgroundColor: '#e5a2c3',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  botaoDesabilitado: {
    opacity: 0.7,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoVoltar: {
    alignItems: 'center',
    padding: 12,
    marginBottom: 16,
  },
  textoBotaoVoltar: {
    color: '#d5afd1',
    fontSize: 14,
    fontWeight: '600',
  },
});