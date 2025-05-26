import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSound } from '../context/SoundProvider'; 

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const { isSoundOn, playClickSound } = useSound(); 

  return (
      <ImageBackground
          source={require('../../assets/tutorial.png')}
          style={styles.backgroundImg}
        >
      <SafeAreaView style={styles.container}>
        <View style={styles.textContainer}>
          <View style={styles.txetWrapper}>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>
              👆 Click on the cells to open them.
            </Text>
          </View>
          <View style={styles.txetWrapper}>
            <Image source={require('../../assets/bomb.png')} />
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>
              Avoid mines - if you open a mine, the game will end.
            </Text>
          </View>
          <View style={styles.txetWrapper}>
            <Image source={require('../../assets/diamand.png')} />
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>
              Open all the safe cells to win.
            </Text>
          </View>
        </View>
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            isSoundOn && playClickSound()
            navigation.navigate('Home')}
          }
            >
            <Image source={require('../../assets/play.png')} />
          </TouchableOpacity>
      </SafeAreaView>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    // justifyContent: 'flex-end',
  },
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 40,
  },
  textContainer: {
    alignItems: 'center',
  },
  txetWrapper: {
    flexDirection: 'row',
    // alignItems: 'center',
    gap: 4,
  },
  text: {
    fontSize: 34,
    color: '#fff',
    textAlign: 'left',
    marginBottom: 25,
  },
  nextButton: {
    marginTop: 40,
  },
});

export default WelcomeScreen;