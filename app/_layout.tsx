import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import * as SplashScreen from 'expo-splash-screen';
import { View, Text } from 'react-native';
import { ThemeProvider } from 'styled-components/native';
import { initializeDatabase } from '../lib/database';

const theme = {
  fonts: {
    regular: 'Poppins_400Regular',
    bold: 'Poppins_700Bold',
  },
  colors: {
    primary: '#4f8cff',
    secondary: '#23284d',
    background: '#181c2f',
    success: '#4caf50',
    danger: '#ff4f70',
    text: '#ffffff',
  },
};

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const LoadingScreen = () => (
  <View style={{ 
    flex: 1, 
    backgroundColor: '#181c2f', 
    justifyContent: 'center', 
    alignItems: 'center' 
  }}>
    <Text style={{ 
      color: '#fff', 
      fontSize: 24, 
      fontFamily: 'Poppins_700Bold' 
    }}>
      Chargement...
    </Text>
  </View>
);

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });
  const [dbInitialized, setDbInitialized] = useState(false);

  useEffect(() => {
    const initApp = async () => {
      try {
        await initializeDatabase();
        setDbInitialized(true);
      } catch (error) {
        console.error('Erreur lors de l\'initialisation:', error);
        setDbInitialized(true); // Continuer même en cas d'erreur
      }
    };

    if (fontsLoaded) {
      initApp();
    }
  }, [fontsLoaded]);

  useEffect(() => {
    if (fontsLoaded && dbInitialized) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, dbInitialized]);

  if (!fontsLoaded || !dbInitialized) {
    return <LoadingScreen />;
  }

  return (
    <ThemeProvider theme={theme}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </SafeAreaProvider>
    </ThemeProvider>
  );
} 