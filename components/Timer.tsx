import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming,
  withRepeat,
  withSequence
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface TimerProps {
  timeLeft: number;
  setTimeLeft: (time: number) => void;
  isActive: boolean;
}

export function Timer({ timeLeft, setTimeLeft, isActive }: TimerProps) {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const pulseAnimation = useSharedValue(1);
  
  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseAnimation.value }],
  }));

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, timeLeft]);

  useEffect(() => {
    // Pulse animation when time is running low
    if (timeLeft <= 10 && timeLeft > 0) {
      pulseAnimation.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 500 }),
          withTiming(1, { duration: 500 })
        ),
        -1,
        true
      );
    } else {
      pulseAnimation.value = withTiming(1, { duration: 200 });
    }
  }, [timeLeft]);

  const getTimeColor = () => {
    if (timeLeft <= 5) return '#f44336';
    if (timeLeft <= 10) return '#FF9800';
    return '#4CAF50';
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.timerContainer, pulseStyle]}>
        <Ionicons name="time-outline" size={Math.max(20, width * 0.05)} color={getTimeColor()} />
        <Text style={[styles.timerText, { color: getTimeColor() }]}>
          {formatTime(timeLeft)}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 12,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: Math.max(20, width * 0.05),
    paddingHorizontal: Math.max(16, width * 0.04),
    paddingVertical: Math.max(8, width * 0.02),
    gap: Math.max(8, width * 0.02),
  },
  timerText: {
    fontSize: Math.max(16, width * 0.04),
    fontWeight: 'bold',
  },
}); 