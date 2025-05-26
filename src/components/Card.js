import React from 'react';
import { TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useSound } from '../context/SoundProvider'; 

const Card = ({ isFlipped, typeImage, onPress, size }) => {
  const adaptive = size / 10;
  const { isSoundOn, playClickSound } = useSound(); 

  return (
    <TouchableOpacity 
    style={[styles.card, {margin: adaptive}]} 
    onPress={() => {
      isSoundOn && playClickSound();
       onPress();
    }
      }>
      <Image
        source={isFlipped ? typeImage : require('../../assets/game/empty.png')}
        style={[styles.image, {width: size, height: size}]}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    // width: 55,
    // height: 55,
    // margin: 10,
  },
  image: {
    // width: 110,
    // height: 110,
    resizeMode: 'contain',
  },
});

export default Card;
