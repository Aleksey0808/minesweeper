import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider'; 

const Header = ({ onRetry, bomb, navigation }) => {
    const fonts = useFont();
    const { isSoundOn, playClickSound } = useSound(); 

  return (
    <View style={styles.container}>
      <View style={styles.wrapperButton}>
        <TouchableOpacity onPress={() => {
          isSoundOn && playClickSound()
          navigation.goBack()
        }
        } 
          style={styles.button}>
          <Image source={require('../../assets/header/back.png')} style={styles.image} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {
          isSoundOn && playClickSound()
          onRetry()
          } } style={styles.button}>
          <Image source={require('../../assets/header/retry.png')} style={styles.image} />
        </TouchableOpacity>
      </View>
      <View style={styles.containerBomb}>
        <Image source={require('../../assets/header/bomb.png')} style={styles.bomb} />
        <Text style={[styles.text, { fontFamily: fonts?.regular }]}>{bomb}</Text>
      </View>
    
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1C354A',
    borderRadius: 23,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 20,
    // marginTop: -10,
    marginBottom: 40,
  },
  wrapperButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  button: {
    padding: 5,
    // marginRight: 20,
  },
  image: {
    resizeMode: 'contain',
  },
  bomb: {
    width: 65,
    header: 62
  },
  containerTitle: {
    marginRight: 10, 
  },
  text: {
    fontSize: 45,
    color: '#4EABFF',
  },
  containerBomb: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
});

export default Header;
