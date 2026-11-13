import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Animated, ImageBackground, StatusBar } from 'react-native';
import TabuleiroMerge from './TabuleiroMerge';

export default function SplashScreen() {
  const [showGame, setShowGame] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      setShowGame(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, [fadeAnim]);

  if (showGame) {
    return <TabuleiroMerge />;
  }

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />

      <Animated.View style={[styles.animationContainer, { opacity: fadeAnim }]}>
        <ImageBackground
          source={require('../assets/fundo.png')}
          style={styles.background}
          resizeMode="cover"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff0f5', // Cor base combinando com o bege/rosa natural da imagem
  },
  animationContainer: {
    flex: 1,
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    // Alinha todos os elementos de dentro do background no centro exato da tela
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '65%', // Ocupará 65% da largura da tela do aparelho (previne que fique enorme ou distorcida)
    height: '40%', // Ocupará até 40% da altura da tela
  },
});