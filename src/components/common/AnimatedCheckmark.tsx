import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '../../theme';

const AnimatedSvg = Animated.createAnimatedComponent(View);

interface AnimatedCheckmarkProps {
  size?: number;
}

export function AnimatedCheckmark({ size = 90 }: AnimatedCheckmarkProps) {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const checkOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          tension: 50,
          friction: 6,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(checkOpacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <AnimatedSvg style={[styles.container, { transform: [{ scale }], opacity }]}>
      <Svg width={size} height={size} viewBox="0 0 90 90">
        <Circle cx="45" cy="45" r="44" fill={colors.success + '18'} stroke={colors.success} strokeWidth="2" />
        <Animated.View style={{ opacity: checkOpacity }}>
          <Svg width={size} height={size} viewBox="0 0 90 90" style={StyleSheet.absoluteFill}>
            <Path
              d="M28 46 L40 58 L62 34"
              fill="none"
              stroke={colors.success}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Animated.View>
      </Svg>
    </AnimatedSvg>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
