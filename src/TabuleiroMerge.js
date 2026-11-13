import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Mapeamento dos níveis com os caminhos estáticos das imagens
const DOCES_POR_NIVEL = {
  1: { nome: 'Rosquinha', imagem: require('../assets/rosquinha.png') },
  2: { nome: 'Cupcake', imagem: require('../assets/cupcake.png') },
  3: { nome: 'Torta', imagem: require('../assets/torta.png') },
  4: { nome: 'Bolo', imagem: require('../assets/bolo.png') },
  5: { nome: 'Sundae', imagem: require('../assets/sundae.png') },
};

export default function HomeScreen({ navigation }) {
  const [board, setBoard] = useState(Array(25).fill(null));
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [pontos, setPontos] = useState(0);

  // Preenche o tabuleiro aleatoriamente com doces de nível 1 ou 2
  const iniciarJogo = () => {
    const novoTabuleiro = Array(25).fill(null).map(() => {
      // 70% de chance de gerar um doce no espaço
      if (Math.random() > 0.3) {
        const nivelAleatorio = Math.random() > 0.5 ? 1 : 2;
        return { level: nivelAleatorio };
      }
      return null;
    });

    setBoard(novoTabuleiro);
    setSelectedIndex(null);
    setPontos(0);
  };

  const handlePress = (index) => {
    const clickedCell = board[index];

    // 1. PRIMEIRO CLIQUE: Selecionar um doce existente
    if (selectedIndex === null) {
      if (clickedCell?.level) {
        setSelectedIndex(index);
      }
      return;
    }

    // 2. CANCELAR: Clicou na mesma célula
    if (selectedIndex === index) {
      setSelectedIndex(null);
      return;
    }

    const originCell = board[selectedIndex];
    if (!originCell?.level) return;

    const newBoard = [...board];

    // 3. MOVER: Célula de destino vazia
    if (clickedCell === null) {
      newBoard[index] = originCell;
      newBoard[selectedIndex] = null;
      setSelectedIndex(null);
    } 
    // 4. FUSÃO (MERGE): Doce igual -> Gera Nível Superior + Pontos
    else if (clickedCell.level === originCell.level) {
      // Impede fundir se já estiver no nível máximo (5)
      if (originCell.level >= 5) {
        setSelectedIndex(index);
        return;
      }

      const proximoNivel = originCell.level + 1;
      newBoard[index] = { level: proximoNivel };
      newBoard[selectedIndex] = null;
      setSelectedIndex(null);
      
      // Soma pontos equivalentes ao novo nível x 10
      setPontos((prev) => prev + proximoNivel * 10);
    } 
    // 5. TROCAR SELEÇÃO: Clicou em doce de nível diferente
    else if (clickedCell.level) {
      setSelectedIndex(index);
      return;
    }

    setBoard(newBoard);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Placar de Pontos no Topo */}
      <View style={styles.header}>
        <Text style={styles.scoreText}>Pontos: {pontos}</Text>
        <Button title="Iniciar Jogo" onPress={iniciarJogo} color="#d81b60" />
      </View>

      {/* Tabuleiro 5x5 */}
      <View style={styles.board}>
        {board.map((cell, index) => {
          const isSelected = selectedIndex === index;
          const doceInfo = cell?.level ? DOCES_POR_NIVEL[cell.level] : null;

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.cell,
                isSelected && styles.selectedCell,
              ]}
              onPress={() => handlePress(index)}
              activeOpacity={0.7}
            >
              {doceInfo && (
                <>
                  <Image source={doceInfo.imagem} style={styles.doceImagem} resizeMode="contain" />
                  <Text style={styles.doceText}>{doceInfo.nome}</Text>
                </>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff0f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
    gap: 10,
  },
  scoreText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#d81b60',
  },
  board: {
    width: 330,
    height: 330,
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#f8bbd0',
    padding: 10,
    borderRadius: 12,
    justifyContent: 'space-between',
    alignContent: 'space-between',
  },
  cell: {
    width: '18%',
    height: '18%',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedCell: {
    borderWidth: 2,
    borderColor: '#ff4081',
    transform: [{ scale: 1.05 }],
  },
  doceImagem: {
    width: '55%',
    height: '55%',
    marginBottom: 2,
  },
  doceText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
});