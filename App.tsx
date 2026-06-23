import React, { useEffect, useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as ExpoSplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import {
  Geologica_300Light,
  Geologica_400Regular,
  Geologica_500Medium,
  Geologica_700Bold,
} from '@expo-google-fonts/geologica';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { restoreDb } from './src/mock/store';

ExpoSplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded] = useFonts({
    Geologica_300Light,
    Geologica_400Regular,
    Geologica_500Medium,
    Geologica_700Bold,
  });
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    restoreDb().then(() => setDbReady(true));
  }, []);

  const onReady = useCallback(async () => {
    if (fontsLoaded && dbReady) {
      await ExpoSplashScreen.hideAsync();
    }
  }, [fontsLoaded, dbReady]);

  useEffect(() => {
    onReady();
  }, [onReady]);

  if (!fontsLoaded || !dbReady) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </SafeAreaProvider>
  );
}
