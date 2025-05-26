import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Modal, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSound } from '../context/SoundProvider'; 

const ModalGame = ({ visible, type, onClose, onRetry, play, onHome }) => {
  const navigation = useNavigation();
  const { isSoundOn, playClickSound } = useSound(); 

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {type === 'lost' ?
              <Image source={require('../../assets/modal/lose.png')} style={styles.modalImage} />
              :
              <Image source={require('../../assets/modal/win.png')} style={styles.modalImage} />
            }
         
            <View style={styles.buttonRow}>
            {type === 'lost' ?
              <TouchableOpacity onPress={() => { 
                isSoundOn && playClickSound()
                onRetry(); 
                onClose(); 
                }}>
                <Image source={require('../../assets/modal/replay.png')} style={styles.buttonImage} />
              </TouchableOpacity>
              :
              <TouchableOpacity onPress={() => { 
                isSoundOn && playClickSound()
                onClose(); 
                play(); 
                }}>
                <Image source={require('../../assets/modal/play.png')} style={styles.buttonImage} />
              </TouchableOpacity>
}
              <TouchableOpacity onPress={() => { 
                isSoundOn && playClickSound()
                onClose(); 
                navigation.navigate('Levels');
                }}>
                <Image source={require('../../assets/modal/levels.png')} style={styles.buttonImage} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  isSoundOn && playClickSound()
                  onHome()
                }
                }
              >
                <Image source={require('../../assets/modal/home.png')} style={styles.buttonImage} />
              </TouchableOpacity>
            </View>
          </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  modalView: {
    flex: 1,
    // width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  winView: {
    flex: 1,
    // width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalImage: {
    resizeMode: 'cover',
  },
  buttonRow: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  buttonImage: {

  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default ModalGame;