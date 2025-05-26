import React, { useContext,useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  Image,
  ImageBackground
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundProvider'; 

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
    const [modalVisible, setModalVisible] = useState(false);
    const { totalDiamonds } = useGame();
    const { isSoundOn, playClickSound } = useSound(); 

  return (
  <ImageBackground
    source={require('../../assets/bg.png')}
    style={styles.backgroundImg}
  >
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
      <TouchableOpacity onPress={() => {
        isSoundOn && playClickSound()
        navigation.navigate('Welcome')}
      }>
          <Image source={require('../../assets/home/instruction.png')} />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => {
         isSoundOn && playClickSound()
        navigation.navigate('Settings')}
      }
        >
          <Image source={require('../../assets/home/settings.png')} />
      </TouchableOpacity>
      </View>
      <View style={styles.wrapperButton}>
        <TouchableOpacity style={styles.playButton} onPress={() => {
           isSoundOn && playClickSound()
          navigation.navigate('Game', {level: 1})}
        }
          >
            <Image source={require('../../assets/home/play.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.playButton} onPress={() => {
           isSoundOn && playClickSound()
          navigation.navigate('Levels')} 
         } >
            <Image source={require('../../assets/home/difficulty.png')} />
        </TouchableOpacity>
      </View>
      <Image style={styles.imageLeft} source={require('../../assets/home/imagwLeft.png')} />
      <Image style={styles.imageRight} source={require('../../assets/home/imageRight.png')} />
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
    padding: 20,
    alignItems: 'center',
  },
  header: {
    width: '98%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  imageRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  imageLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  wrapperButton: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20,
    marginTop: 'auto',
    marginBottom: 300,
  },
  playButton: {

  },
});

export default HomeScreen;