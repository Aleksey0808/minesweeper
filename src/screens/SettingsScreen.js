import React, { useContext,useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  Image,
  ImageBackground,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundProvider'; 

const { width } = Dimensions.get('window');

const SettingsScreen = ({ navigation }) => {
    const [modalVisible, setModalVisible] = useState(false);
    const { totalDiamonds } = useGame();
    const fonts = useFont();
    const { isMusicOn, setIsMusicOn, isSoundOn, setIsSoundOn, playClickSound } = useSound(); 

    const toggleMusic = () => {
      setIsMusicOn(prev => !prev);
    };
  
    const toggleSound = () => {
      setIsSoundOn(!isSoundOn)
      isSoundOn && playClickSound();
    };

    const handlePolicy = () => {
      Linking.openURL('https://targetcheck.icu/minesweeper-policy');
    };

    const handleTerms = () => {
      Linking.openURL('https://targetcheck.icu/minesweeper-terms');
    };

  return (
  <ImageBackground
    source={require('../../assets/levels/levelsBg.png')}
    style={styles.backgroundImg}
  >
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => {
           isSoundOn && playClickSound()
          navigation.goBack()}
        }
          >
            <Image source={require('../../assets/header/back.png')} />
        </TouchableOpacity>
      </View>
        <ImageBackground
          source={require('../../assets/settings/board.png')}
          style={styles.board}
        >
          <View style={styles.wrapperButton}>
            <TouchableOpacity style={styles.button} onPress={() => toggleSound()}>
              <Text style={[styles.text, { fontFamily: fonts?.regular }]}>Sound</Text>
              {isSoundOn ?
                <Image source={require('../../assets/settings/on.png')} />
              :
                <Image source={require('../../assets/settings/off.png')} />
              }
            </TouchableOpacity>
 
              <TouchableOpacity style={styles.button} onPress={() => toggleMusic()}>
                <Text style={[styles.text, { fontFamily: fonts?.regular }]}>Music</Text>
                {isMusicOn ?
                  <Image source={require('../../assets/settings/on.png')} />
                :
                  <Image source={require('../../assets/settings/off.png')} />
                }
              </TouchableOpacity>
            </View>
            <View style={styles.wrapperPolicy}>
              <TouchableOpacity style={styles.link} onPress={handlePolicy}>
              <Text style={[styles.textLink, { fontFamily: fonts.regular }]}>Privacy Policy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.link} onPress={handleTerms}>
              <Text style={[styles.textLink, { fontFamily: fonts.regular }]}>Terms Of Use</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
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
  board: {
    marginTop: 100,
    flex: 1,
    height: 300,
    width: 300,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  wrapperButton: {
    marginTop: 40,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  wrapper: {
    zIndex: 999
  },
  text: {
    fontSize: 45,
    color: '#fff',
  },
  wrapperPolicy: {
    marginTop: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start', 
    gap: 10,
  },
  link: {
    backgroundColor: '#203D54',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25
  },
  textLink: {
    fontSize: 20,
    color: '#fff',
  }
});

export default SettingsScreen;