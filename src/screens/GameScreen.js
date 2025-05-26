import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ImageBackground, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../components/Card';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';
import ModalGame from '../components/ModalGame';

const { width } = Dimensions.get('window');

const GameScreen = ({ navigation, route }) => {
  const { currentLevel, grid, gameState, openedDiamonds, startLevel, openCell, restartLevel } = useGame();
  const [showCards, setShowCards] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('');
  const {level} = route.params
  console.log('currentLevel.id', currentLevel.id )

  const playNext = () => {
    setModalVisible(false);
    const nextLevelId = currentLevel.id < 4 ? currentLevel.id + 1 : 1; 
    console.log('nextLevelId.id', nextLevelId.id)
    navigation.setParams({ level: nextLevelId });
  };

  const revealCardsTemporarily = () => {
    setShowCards(true);
    setTimeout(() => {
      setShowCards(false);
    }, 2000);
  };

  useEffect(() => {
    startLevel(level); 
    setShowCards(true);
    const timer = setTimeout(() => {
      setShowCards(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [level, grid.length]); 
  

  useEffect(() => {
    if (gameState === 'won') {
      setModalType('won');
      setModalVisible(true);
    } else if (gameState === 'lost') {
      setModalType('lost');
      setModalVisible(true);
    }
  }, [gameState]);

  const getCellContent = (cell) => {
    if (!cell.isOpen && !showCards) {
      return require('../../assets/game/empty.png')
    }
    switch (cell.type) {
      case 'diamond':
        return require('../../assets/game/diamond.png')
      case 'bomb':
        return require('../../assets/game/bomb.png')
      default:
        return require('../../assets/game/empty.png')
    }
  };

  return (
    <ImageBackground source={require('../../assets/game/bg.png')} style={styles.backgroundImg}>
      <SafeAreaView style={styles.container}>
        <Header navigation={navigation} onRetry={revealCardsTemporarily} bomb={currentLevel.bombs}  />
        <View style={styles.gridContainer}>
          {grid.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((cell, colIndex) => (
                <Card
                  size={currentLevel.size}
                  key={`${rowIndex}-${colIndex}`}
                  isFlipped={showCards || cell.isOpen}
                  typeImage={getCellContent(cell)}
                  onPress={() => !showCards && openCell(rowIndex, colIndex)}
                />
              ))}
            </View>
          ))}
        </View>
        <ModalGame
          visible={modalVisible}
          type={modalType}
          onClose={() => {
            setModalVisible(false);
          }}
          play={playNext}
          onRetry={revealCardsTemporarily}
          onHome={() => {
            navigation.navigate('Home');
            setModalVisible(false);
          }
          }
        />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default GameScreen;