import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../theme';
import { Logo } from './Logo';

export function SplashScreen() {
  return (
    <View style={styles.container}>
      <Logo width={200} height={40} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
});
