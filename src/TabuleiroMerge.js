import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, ImageBackground, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createAudioPlayer, preload, useAudioPlayer } from 'expo-audio';


// Mapeamento dos doces para o Nível 1 (e níveis ímpares)
const DOCES_POR_NIVEL1 = {
  1: { nome: 'Rosquinha', imagem: require('../assets/rosquinha.png') },
  2: { nome: 'Cupcake', imagem: require('../assets/cupcake.png') },
  3: { nome: 'Torta', imagem: require('../assets/torta.png') },
  4: { nome: 'Bolo', imagem: require('../assets/bolo.png') },
  5: { nome: 'Sundae', imagem: require('../assets/sundae.png') },
  6: { nome: 'algodao', imagem: require('../assets/algodao.png') }, 
  7: { nome: 'bolacha', imagem: require('../assets/bolacha.png') },   
};

// Mapeamento dos doces para o Nível 2 (e níveis pares)
const DOCES_POR_NIVEL2 = {
  1: { nome: 'bolinho', imagem: require('../assets/bolinho.png') },
  2: { nome: 'pilulito', imagem: require('../assets/pilulito.png') },
  3: { nome: 'xicara', imagem: require('../assets/xicara.png') },
  4: { nome: 'bolo_rosa', imagem: require('../assets/bolo_rosa.png') },
  5: { nome: 'milkshake', imagem: require('../assets/milkshake.png') }, 
 
};



// Mapeamento dos doces para o Nível 3 (e níveis ímpares)
const DOCES_POR_NIVEL3 = {
  1: { nome: 'bolo_rosa', imagem: require('../assets/bolo_rosa.png') },
  2: { nome: 'panna-cotta', imagem: require('../assets/panna-cotta.png') },
  3: { nome: 'chocolate-quente', imagem: require('../assets/chocolate-quente.png') },
  4: { nome: 'sonho', imagem: require('../assets/sonho.png') },
  5: { nome: 'pretzel', imagem: require('../assets/pretzel.png') },
  6: { nome: 'bolo-rolinho', imagem: require('../assets/bolo-rolinho.png') }, 
};



// Mapeamento dos doces para o Nível 4 (e níveis pares)
const DOCES_POR_NIVEL4 = {
  1: { nome: 'rocambole-suico', imagem: require('../assets/rocambole-suico.png') },
  2: { nome: 'caramelo', imagem: require('../assets/caramelo.png') },
  3: { nome: 'maca-caramelo', imagem: require('../assets/maca-caramelo.png') },
  4: { nome: 'beijinho', imagem: require('../assets/beijinho.png') },
  5: { nome: 'bastao-de-doce', imagem: require('../assets/bastao-de-doce.png') },
  6: { nome: 'dango', imagem: require('../assets/dango.png') }, 
};

// Mapeamento dos doces para o Nível 5 (e níveis ímpares)
const DOCES_POR_NIVEL5 = {
  1: { nome: 'cafe-gelado', imagem: require('../assets/cafe-gelado.png') },
  2: { nome: 'pudim', imagem: require('../assets/pudim.png') },
  3: { nome: 'churros', imagem: require('../assets/churros.png') },
  4: { nome: 'gelatina', imagem: require('../assets/gelatina.png') },
  5: { nome: 'bolinho-de-chuva', imagem: require('../assets/bolinho-de-chuva.png') },
  6: { nome: 'cremoso', imagem: require('../assets/cremoso.png') }, 
};


// Lista de fundos por nível
const FUNDOS_POR_NIVEL = [
  require('../assets/fundo2.png'),
  require('../assets/fundo3.png'),
  require('../assets/fundo4.png'),
  require('../assets/fundo5.png')
];

// 2. Mapeie os arquivos de som
const SONS = {
  fundo: require('../assets/sweet.mp3'),
  fusao: require('../assets/level.mp3'),
  vitoria: require('../assets/vitoria.mp3'),
};

void preload(SONS.vitoria).catch((error) => {
  console.error('Erro ao preparar o som de vitória:', error);
});



// 3. Função auxiliar para tocar efeito sonoro e liberar memória ao terminar
function tocarSom(arquivoSom) {
  try {
    const player = createAudioPlayer(arquivoSom);
    player.play();

    // Libera o player da memória após o áudio terminar (ex: 2 segundos)
    setTimeout(() => {
      player.remove();
    }, 2000);
  } catch (error) {
    console.log('Erro ao reproduzir áudio:', error);
  }
}

const NIVEL_MAXIMO_DOCE = 7;
const META_DOCES_RESTANTES = 3;
const NIVEL_MAXIMO_JOGO = 5;

const criarTabuleiroInicial = () => {
  const novoTabuleiro = Array(25).fill(null);

  for (let index = 0; index < novoTabuleiro.length; index += 1) {
    novoTabuleiro[index] = { level: Math.random() > 0.5 ? 1 : 2 };
  }

  return novoTabuleiro;
};

export default function HomeScreen() {
  const [board, setBoard] = useState(criarTabuleiroInicial);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [pontos, setPontos] = useState(0);
  const [nivelJogo, setNivelJogo] = useState(1);
  const [jogoIniciado, setJogoIniciado] = useState(true);
  const [jogoCompleto, setJogoCompleto] = useState(false);
  const playerFundo = useAudioPlayer(SONS.fundo);
  const playerVitoria = useAudioPlayer(SONS.vitoria);

  useEffect(() => {
    playerFundo.loop = true;
    playerFundo.play();

    return () => {
      playerFundo.pause();
    };
  }, [playerFundo]);

  // Seleciona o fundo dinamicamente com base no nível atual
  const fundoAtual = FUNDOS_POR_NIVEL[(nivelJogo - 1) % FUNDOS_POR_NIVEL.length];

  // Alterna o conjunto de doces: Níveis ímpares usam o Grupo 1, níveis pares usam o Grupo 2
  const docesAtuaisObj = nivelJogo % 5 === 1
    ? DOCES_POR_NIVEL1
    : nivelJogo % 5 === 2
      ? DOCES_POR_NIVEL2
      : nivelJogo % 5 === 3
        ? DOCES_POR_NIVEL3
        : nivelJogo % 5 === 4
         ? DOCES_POR_NIVEL4
        : nivelJogo % 5 === 0 
          ? DOCES_POR_NIVEL5
        : nivelJogo % 5 === 0 

  const calcularQuantidadeDoces = (nivel) => {
    return 25;
  };

  const verificarAvancoDeNivel = (tabuleiroAtualizado) => {
    const docesRestantes = tabuleiroAtualizado.filter((cell) => cell !== null).length;

    if (docesRestantes <= META_DOCES_RESTANTES) {
      if (nivelJogo === NIVEL_MAXIMO_JOGO) {
        playerVitoria.seekTo(0).catch((error) => {
          console.error('Erro ao reiniciar som de vitória:', error);
        });
        playerVitoria.play();
        setJogoCompleto(true);
        return;
      }

      const proximoNivelJogo = nivelJogo + 1;

      playerVitoria.seekTo(0).catch((error) => {
        console.error('Erro ao reiniciar som de vitória:', error);
      });
      playerVitoria.play();

      Alert.alert(
        `Nível ${nivelJogo} Concluído!`,
        `Restaram ${docesRestantes} doces. Avançando para o Nível ${proximoNivelJogo}!`,
        [
          {
            text: 'Continuar',
            onPress: () => {
              setNivelJogo(proximoNivelJogo);
              montarTabuleiroParaNivel(proximoNivelJogo);
            },
          },
        ],
        { cancelable: false }
      );
    }
  };

  const montarTabuleiroParaNivel = (nivelAlvo) => {
    playerFundo.loop = true;
    playerFundo.play();

    const totalCasas = 25;
    const quantidadeDoces = calcularQuantidadeDoces(nivelAlvo);
    const novoTabuleiro = Array(totalCasas).fill(null);

    let colocados = 0;
    while (colocados < quantidadeDoces) {
      const pos = Math.floor(Math.random() * totalCasas);
      if (novoTabuleiro[pos] === null) {
        const nivelAleatorio = Math.random() > 0.5 ? 1 : 2;
        novoTabuleiro[pos] = { level: nivelAleatorio };
        colocados++;
      }
    }

    setBoard(novoTabuleiro);
    setSelectedIndex(null);
    setJogoIniciado(true);
  };

  const avancarNivel = () => {
    const docesRestantes = board.filter((cell) => cell !== null).length;

    if (!jogoIniciado) {
      Alert.alert('Jogo não iniciado', 'Inicie o jogo antes de avançar de nível.');
      return;
    }

    if (docesRestantes > META_DOCES_RESTANTES) {
      Alert.alert(
        'Meta não alcançada',
        `Faltam doces: preciso deixar apenas ${META_DOCES_RESTANTES} ou menos para avançar.`
      );
      return;
    }

    if (nivelJogo === NIVEL_MAXIMO_JOGO) {
      playerVitoria.seekTo(0).catch((error) => {
        console.error('Erro ao reiniciar som de vitória:', error);
      });
      playerVitoria.play();
      setJogoCompleto(true);
      return;
    }

    const proximoNivelJogo = nivelJogo + 1;
    setNivelJogo(proximoNivelJogo);
    montarTabuleiroParaNivel(proximoNivelJogo);
  };

  const reiniciarJogo = () => {
    setPontos(0);
    setJogoCompleto(false);
    setNivelJogo(1);
    montarTabuleiroParaNivel(1);
  };

  const reiniciarDoces = () => {
    montarTabuleiroParaNivel(nivelJogo);
  };

  const handlePress = (index) => {
    const clickedCell = board[index];

    if (selectedIndex === null) {
      if (clickedCell?.level) {
        setSelectedIndex(index);
      }
      return;
    }

    if (selectedIndex === index) {
      setSelectedIndex(null);
      return;
    }

    const originCell = board[selectedIndex];
    if (!originCell?.level) return;

    const newBoard = [...board];
    let houveFusao = false;

    if (clickedCell === null) {
      newBoard[index] = originCell;
      newBoard[selectedIndex] = null;
      setSelectedIndex(null);
    } else if (clickedCell.level === originCell.level) {
      houveFusao = true;

      if (originCell.level === NIVEL_MAXIMO_DOCE) {
        newBoard[index] = null;
        newBoard[selectedIndex] = null;
        setSelectedIndex(null);
        setPontos((prev) => prev + 100);
      } else {
        const proximoNivelDoce = originCell.level + 1;
        newBoard[index] = { level: proximoNivelDoce };
        newBoard[selectedIndex] = null;
        setSelectedIndex(null);
        setPontos((prev) => prev + proximoNivelDoce * 10);
      }
    } else if (clickedCell.level) {
      setSelectedIndex(index);
      return;
    }
    if (houveFusao) {
      tocarSom(SONS.fusao);
    }

    setBoard(newBoard);

    if (houveFusao) {
      verificarAvancoDeNivel(newBoard);
    }
  };

  const docesAtuaisCount = board.filter((cell) => cell !== null).length;

  return (
    <ImageBackground
      source={fundoAtual}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.topLeftScore}>
          <Image
            source={require('../assets/coin.png')}
            style={styles.coinIcon}
            resizeMode="contain"
          />
          <Text style={styles.scoreText}>{pontos}</Text>
        </View>

        <View style={styles.topRightLevel}>
          <Text style={styles.levelText}>Nível {nivelJogo}</Text>
        </View>

        <View style={styles.header}>
          <View style={styles.botoesAcao}>
            <TouchableOpacity
              style={styles.botaoAcao}
              onPress={avancarNivel}
              activeOpacity={0.7}
            >
              <Text style={styles.botaoTexto}>Próximo Nível</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoAcao}
              onPress={reiniciarDoces}
              activeOpacity={0.7}
            >
              <Text style={styles.botaoTexto}>Reiniciar</Text>
            </TouchableOpacity>
          </View>
          {jogoIniciado && (
            <View style={styles.metaBadge}>
              <Text style={styles.metaText}>
                Doces: {docesAtuaisCount} (Meta: ≤ {META_DOCES_RESTANTES})
              </Text>
            </View>
          )}
        </View>

        <View style={styles.board}>
          {board.map((cell, index) => {
            const isSelected = selectedIndex === index;
            // Pega a imagem do doce baseada no nível atual (grupo 1 ou grupo 2)
            const doceInfo = cell?.level ? docesAtuaisObj[cell.level] : null;

            return (
              <TouchableOpacity
                key={index}
                style={[styles.cell, isSelected && styles.selectedCell]}
                onPress={() => handlePress(index)}
                activeOpacity={0.7}
              >
                {doceInfo && (
                  <Image
                    source={doceInfo.imagem}
                    style={styles.doceImage}
                    resizeMode="contain"
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

      </SafeAreaView>
      {jogoCompleto && (
        <View style={styles.parabensOverlay}>
          <Image
            source={require('../assets/parabens.jpg')}
            style={styles.parabensImagem}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={styles.botaoReiniciarParabens}
            onPress={reiniciarJogo}
            activeOpacity={0.7}
          >
            <Text style={[styles.botaoTexto, styles.botaoReiniciarParabensTexto]}>Reiniciar</Text>
          </TouchableOpacity>
        </View>
      )}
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
    marginBottom: 16,
    alignItems: 'center',
    gap: 8,
  },
  botoesAcao: {
    flexDirection: 'row',
    gap: 10,
  },
  botaoAcao: {
    backgroundColor: '#d81b60',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  botaoTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  parabensOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  parabensImagem: {
    width: '100%',
    height: '100%',
  },
  botaoReiniciarParabens: {
    position: 'absolute',
    bottom: '17%',
    alignSelf: 'center',
    width: 190,
    alignItems: 'center',
    backgroundColor: '#d81b60',
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 14,
  },
  botaoReiniciarParabensTexto: {
    fontSize: 20,
  },
  metaBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 14,
  },
  metaText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#880e4f',
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#d81b60',
  },
  coinIcon: {
    width: 26,
    height: 26,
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
  topRightLevel: {
    position: 'absolute',
    top: 45,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  levelText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d81b60',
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
});