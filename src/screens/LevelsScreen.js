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

const LevelsScreen = ({ navigation }) => {
    const fonts = useFont();
    const [modalVisible, setModalVisible] = useState(false);
    const { currentLevel, startLevel, levels } = useGame();
    const { isSoundOn, playClickSound } = useSound(); 


    const renderItem = (item) => {
      const level = item.id;

      return(
        <View key={item.id}>
        <ImageBackground
          source={require('../../assets/levels/board.png')}
          style={styles.levelWrapper}
        >
          <View style={styles.info}>
            <View style={styles.fieldWrapper}>
              <Text style={[styles.text, { fontFamily: fonts.regular }]}>Field: </Text>
              <Text style={[styles.number, { fontFamily: fonts.regular }]}>{item.gridSize.cols}x{item.gridSize.rows}</Text>
            </View>
            <View style={styles.fieldWrapper}>
              <Text style={[styles.text, { fontFamily: fonts.regular }]}>Mines: </Text>
              <View style={styles.fieldWrapper}>
                <Image source={require('../../assets/levels/bomb.png')} />
                <Text style={[styles.number, { fontFamily: fonts.regular }]}>{item.bombs}</Text>
              </View>
            </View>
          </View>
           <TouchableOpacity style={styles.playButton} onPress={() => {
            isSoundOn && playClickSound()
            navigation.navigate('Game', {level})}
           }
             >
              <Image source={require('../../assets/levels/play.png')} />
            </TouchableOpacity>
        </ImageBackground>
      </View>
      )
    }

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
      {levels.map((item) => renderItem(item))}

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
    justifyContent: 'flex-start',
    marginBottom: 40,
  },
  levelWrapper: {
    flexDirection:'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minWidth: 300,
    height: 120,
    padding: 20,
    marginBottom: 20,
  },
  info: {

  },
  fieldWrapper:{
    flexDirection:'row',
    alignItems: 'center'
  },
  text: {
    fontSize: 20,
    color: '#fff',
  },
  number: {
    fontSize: 32,
    color: '#00E900',
  },
});

export default LevelsScreen;