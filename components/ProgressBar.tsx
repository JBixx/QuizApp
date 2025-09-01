import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming,
  interpolate,
  Extrapolate
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const progress = useSharedValue(0);
  
  const animatedStyle = useAnimatedStyle(() => {
    const widthPercent = interpolate(
      progress.value,
      [0, 1],
      [0, 100],
      Extrapolate.CLAMP
    );
    
    return {
      width: `${widthPercent}%`,
    };
  });

  useEffect(() => {
    const newProgress = current / total;
    progress.value = withTiming(newProgress, { duration: 500 });
  }, [current, total]);

  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <Animated.View style={[styles.fill, animatedStyle]} />
      </View>
      <View style={styles.textContainer}>
        <Animated.Text style={styles.text}>
          {current} / {total}
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  background: {
    height: Math.max(8, width * 0.02),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: Math.max(4, width * 0.01),
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: Math.max(4, width * 0.01),
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  text: {
    fontSize: Math.max(14, width * 0.035),
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
}); 