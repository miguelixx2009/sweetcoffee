import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button, Image, ImageBackground, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Mapeamento dos níveis para os nomes dos doces e personagens
const DOCES_POR_NIVEL = {
  1: { nome: 'Rosquinha', imagem: require('../assets/rosquinha.png') },
  2: { nome: 'Cupcake', imagem: require('../assets/cupcake.png') },
  3: { nome: 'Torta', imagem: require('../assets/torta.png') },
  4: { nome: 'Bolo', imagem: require('../assets/bolo.png') },
  5: { nome: 'Sundae', imagem: require('../assets/sundae.png') },
  6: { nome: 'algodao', imagem: require('../assets/algodao.png') }, 
  7: { nome: 'bolacha', imagem: require('../assets/bolacha.png') },   
};

export default function HomeScreen() {
  const [board, setBoard] = useState(Array(25).fill(null));
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [pontos, setPontos] = useState(0);
  const [jogoIniciado, setJogoIniciado] = useState(false);

  // Função para embaralhar o tabuleiro caso não restem movimentos (evita sobrar peças travadas)
  const embaralharTabuleiro = (currentBoard) => {
    // Pega apenas as células que possuem doces ativos
    const pecasAtivas = currentBoard.filter(cell => cell !== null);
    
    // Se o tabuleiro estiver totalmente vazio ou com poucas peças, não precisa embaralhar
    if (pecasAtivas.length === 0) return currentBoard;

    // Embaralha aleatoriamente as peças ativas de volta para o array de 25 casas
    const novoTabuleiro = Array(25).fill(null);
    const posicoesDisponiveis = Array.from({ length: 25 }, (_, i) => i);

    pecasAtivas.forEach(peca => {
      const randomIndex = Math.floor(Math.random() * posicoesDisponiveis.length);
      const pos = posicoesDisponiveis.splice(randomIndex, 1)[0];
      novoTabuleiro[pos] = peca;
    });

    return novoTabuleiro;
  };

  // Verifica se ainda existem movimentos possíveis no tabuleiro
  const verificarMovimentos = (currentBoard) => {
    // Se ainda houver espaços vazios (null), o jogo continua normalmente
    if (currentBoard.includes(null)) return true;

    // Checa se há pares iguais adjacentes (horizontal ou vertical)
    for (let i = 0; i < 25; i++) {
      const current = currentBoard[i];
      if (!current) continue;

      const row = Math.floor(i / 5);
      const col = i % 5;

      // Direita
      if (col < 4 && currentBoard[i + 1]?.level === current.level) return true;
      // Baixo
      if (row < 4 && currentBoard[i + 5]?.level === current.level) return true;
    }

    return false; // Sem movimentos possíveis
  };

  // Preenche o tabuleiro completamente no início
  const iniciarJogo = () => {
    const totalCasas = 25;
    const novoTabuleiro = Array(totalCasas).fill(null);

    for (let i = 0; i < totalCasas; i++) {
      const nivelAleatorio = Math.random() > 0.5 ? 1 : 2;
      novoTabuleiro[i] = { level: nivelAleatorio };
    }

    setBoard(novoTabuleiro);
    setSelectedIndex(null);
    setJogoIniciado(true);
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

    let newBoard = [...board];

    // 3. MOVER: Célula de destino vazia
    if (clickedCell === null) {
      newBoard[index] = originCell;
      newBoard[selectedIndex] = null;
      setSelectedIndex(null);
    } 
    // 4. FUSÃO (MERGE): Doce igual -> Gera Nível Superior + Pontos
    else if (clickedCell.level === originCell.level) {
      const proximoNivel = originCell.level + 1;
      newBoard[index] = { level: proximoNivel };
      newBoard[selectedIndex] = null;
      setSelectedIndex(null);
      
      setPontos((prev) => prev + proximoNivel * 10);
    } 
    // 5. TROCAR SELEÇÃO: Clicou em doce de nível diferente
    else if (clickedCell.level) {
      setSelectedIndex(index);
      return;
    }

    // Se o tabuleiro encheu e não há mais jogadas, reorganiza automaticamente para não sobrar peças isoladas travadas
    if (!verificarMovimentos(newBoard)) {
      Alert.alert("Tabuleiro Travado!", "As peças foram reembaralhadas para você continuar jogando sem sobra de itens.");
      newBoard = embaralharTabuleiro(newBoard);
    }

    setBoard(newBoard);
  };

  return (
    <ImageBackground 
      source={require('../assets/fundo2.png')} 
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        {/* Placar de Pontos fixo no canto superior esquerdo */}
        <View style={styles.topLeftScore}>
          <Image 
            source={require('../assets/coin.png')} 
            style={styles.coinIcon} 
            resizeMode="contain" 
          />
          <Text style={styles.scoreText}>{pontos}</Text>
        </View>

        {/* Botão alterna entre "Iniciar Jogo" e "Reiniciar" */}
        <View style={styles.header}>
          <Button 
            title={jogoIniciado ? "Reiniciar" : "Iniciar Jogo"} 
            onPress={iniciarJogo} 
            color="#d81b60" 
          />
        </View>

        {/* Tabuleiro 5x5 */}
        <View style={styles.board}>
          {board.map((cell, index) => {
            const isSelected = selectedIndex === index;
            const itemInfo = cell?.level ? DOCES_POR_NIVEL[cell.level] : null;

            return (
              <TouchableOpacity
                key={index}
                style={[styles.cell, isSelected && styles.selectedCell]}
                onPress={() => handlePress(index)}
                activeOpacity={0.7}
              >
                {itemInfo && (
                  <Image 
                    source={itemInfo.imagem} 
                    style={styles.doceImage} 
                    resizeMode="contain" 
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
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
  coinIcon: {
    width: 28,
    height: 28,
  },
  board: {
    width: 330,
    height: 330,
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#f8bbd0',
    padding: 8,
    borderRadius: 12,
  },
  cell: {
    width: '18%',
    height: '18%',
    margin: '1%',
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
  doceImage: {
    width: '80%',
    height: '80%',
  },
  topLeftScore: {
    position: 'absolute',
    top: 45,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 8,
  },
});