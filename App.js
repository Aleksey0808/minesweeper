
import { View, Image, StyleSheet, StatusBar } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { FontProvider } from "./src/context/FontContext";
import { GameProvider } from "./src/context/GameContext";
import { SoundProvider } from "./src/context/SoundProvider";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import GameScreen from "./src/screens/GameScreen";
import LevelsScreen from "./src/screens/LevelsScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createStackNavigator();

export default function App() {

  return (
    <SoundProvider>
    <GameProvider>
    <FontProvider>
      <NavigationContainer>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Levels" component={LevelsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </FontProvider>
    </GameProvider>
    </SoundProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#1A2339", 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20,
    position: "absolute",
    height: 90,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  iconWrapper: {

    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {
    width: 92,
    height: 6,
    backgroundColor: "#BD286B",
    borderRadius: 3,
    marginTop: 20,
  },
});
