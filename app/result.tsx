import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming,
  withSequence,
  withDelay
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { StatsModal } from '../components/StatsModal';
import { SoundEffects } from '../components/SoundEffects';
import { translations } from '../lib/translations';
import { statsManager } from '../lib/stats';

const { width, height } = Dimensions.get('window');

export default function ResultScreen() {
  const { score, total, category, time } = useLocalSearchParams();
  const router = useRouter();
  
  const [showStats, setShowStats] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [newAchievements, setNewAchievements] = useState<any[]>([]);
  
  const scoreNum = parseInt(score as string);
  const totalNum = parseInt(total as string);
  const timeSpent = parseInt(time as string) || 0;
  const percentage = Math.round((scoreNum / totalNum) * 100);
  
  // Animation values
  const containerScale = useSharedValue(0);
  const scoreScale = useSharedValue(0);
  const buttonsTranslateY = useSharedValue(50);
  const confettiOpacity = useSharedValue(0);
  const achievementsOpacity = useSharedValue(0);
  
  const containerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: containerScale.value }],
  }));
  
  const scoreAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scoreScale.value }],
  }));
  
  const buttonsAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: buttonsTranslateY.value }],
  }));
  
  const confettiAnimatedStyle = useAnimatedStyle(() => ({
    opacity: confettiOpacity.value,
  }));

  const achievementsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: achievementsOpacity.value,
  }));

  useEffect(() => {
    // Start animations
    containerScale.value = withSpring(1, { damping: 15, stiffness: 100 });
    
    setTimeout(() => {
      scoreScale.value = withSequence(
        withSpring(1.2, { damping: 10, stiffness: 200 }),
        withSpring(1, { damping: 15, stiffness: 100 })
      );
    }, 300);
    
    setTimeout(() => {
      buttonsTranslateY.value = withSpring(0, { damping: 15, stiffness: 100 });
    }, 600);
    
    // Vérifier les nouveaux succès
    const stats = statsManager.getStats();
    const unlockedAchievements = stats.achievements.filter(a => a.unlocked);
    const recentAchievements = unlockedAchievements.filter(a => {
      if (!a.unlockedAt) return false;
      const unlockTime = new Date(a.unlockedAt).getTime();
      const currentTime = Date.now();
      return (currentTime - unlockTime) < 5000; // Succès débloqués dans les 5 dernières secondes
    });
    
    if (recentAchievements.length > 0) {
      setNewAchievements(recentAchievements);
      setTimeout(() => {
        setShowAchievements(true);
        achievementsOpacity.value = withTiming(1, { duration: 500 });
      }, 1500);
    }
    
    // Show confetti for good scores
    if (percentage >= 80) {
      setTimeout(() => {
        setShowConfetti(true);
        confettiOpacity.value = withTiming(1, { duration: 500 });
        SoundEffects.playVictory();
      }, 1000);
    }
  }, []);

  const getScoreMessage = () => {
    if (percentage >= 90) return translations.result.messages.excellent;
    if (percentage >= 80) return translations.result.messages.great;
    if (percentage >= 70) return translations.result.messages.good;
    if (percentage >= 60) return translations.result.messages.notBad;
    return translations.result.messages.keepPracticing;
  };

  const getScoreColor = () => {
    if (percentage >= 80) return "#4CAF50";
    if (percentage >= 60) return "#FF9800";
    return "#f44336";
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayAgain = () => {
    SoundEffects.playButtonClick();
    router.push(`/quiz?category=${category}`);
  };

  const handleGoHome = () => {
    SoundEffects.playButtonClick();
    router.push('/');
  };

  const handleShowStats = () => {
    SoundEffects.playButtonClick();
    setShowStats(true);
  };

  const handleCloseAchievements = () => {
    achievementsOpacity.value = withTiming(0, { duration: 300 });
    setTimeout(() => {
      setShowAchievements(false);
    }, 300);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2', '#f093fb']}
        style={styles.background}
      >
        {/* Confetti for good scores */}
        {showConfetti && (
          <Animated.View style={[styles.confettiContainer, confettiAnimatedStyle]}>
            <Text style={styles.confetti}>🎉</Text>
            <Text style={[styles.confetti, styles.confetti2]}>🎊</Text>
            <Text style={[styles.confetti, styles.confetti3]}>🏆</Text>
            <Text style={[styles.confetti, styles.confetti4]}>⭐</Text>
          </Animated.View>
        )}

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <Animated.View style={[styles.header, containerAnimatedStyle]}>
            <Text style={styles.title}>{translations.result.title}</Text>
            <Text style={styles.subtitle}>
              {translations.result.subtitle} {translations.home.categories[category as keyof typeof translations.home.categories]?.title || category}
            </Text>
          </Animated.View>

          {/* Score Display */}
          <Animated.View style={[styles.scoreContainer, scoreAnimatedStyle]}>
            <View style={styles.scoreCard}>
              <Text style={styles.scoreLabel}>{translations.result.scoreLabel}</Text>
              <View style={styles.scoreCircle}>
                <Text style={[styles.scoreText, { color: getScoreColor() }]}>
                  {scoreNum}/{totalNum}
                </Text>
                <Text style={[styles.percentageText, { color: getScoreColor() }]}>
                  {percentage}%
                </Text>
              </View>
              <Text style={styles.scoreMessage}>{getScoreMessage()}</Text>
              
              {/* Time spent */}
              {timeSpent > 0 && (
                <View style={styles.timeContainer}>
                  <Ionicons name="time-outline" size={20} color="rgba(255, 255, 255, 0.7)" />
                  <Text style={styles.timeText}>Temps: {formatTime(timeSpent)}</Text>
                </View>
              )}
            </View>
          </Animated.View>

          {/* Action Buttons */}
          <Animated.View style={[styles.buttonsContainer, buttonsAnimatedStyle]}>
            <TouchableOpacity
              style={styles.button}
              onPress={handlePlayAgain}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#4CAF50', '#45a049']}
                style={styles.buttonGradient}
              >
                <Ionicons name="refresh" size={24} color="white" />
                <Text style={styles.buttonText}>{translations.result.playAgain}</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={handleShowStats}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#2196F3', '#1976D2']}
                style={styles.buttonGradient}
              >
                <Ionicons name="stats-chart" size={24} color="white" />
                <Text style={styles.buttonText}>{translations.result.viewStats}</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={handleGoHome}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#FF9800', '#F57C00']}
                style={styles.buttonGradient}
              >
                <Ionicons name="home" size={24} color="white" />
                <Text style={styles.buttonText}>{translations.result.goHome}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>

        {/* Stats Modal */}
        <StatsModal
          visible={showStats}
          onClose={() => setShowStats(false)}
          score={scoreNum}
          total={totalNum}
          category={category as string}
        />

        {/* Achievements Modal */}
        {showAchievements && (
          <Animated.View style={[styles.achievementsOverlay, achievementsAnimatedStyle]}>
            <View style={styles.achievementsContainer}>
              <Text style={styles.achievementsTitle}>🎉 Nouveaux Succès !</Text>
              {newAchievements.map((achievement, index) => (
                <View key={achievement.id} style={styles.achievementItem}>
                  <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                  <View style={styles.achievementInfo}>
                    <Text style={styles.achievementName}>{achievement.name}</Text>
                    <Text style={styles.achievementDescription}>{achievement.description}</Text>
                  </View>
                </View>
              ))}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleCloseAchievements}
              >
                <Text style={styles.closeButtonText}>{translations.common.close}</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        )}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  confettiContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confetti: {
    fontSize: 60,
    position: 'absolute',
  },
  confetti2: {
    top: '20%',
    right: '20%',
    fontSize: 50,
  },
  confetti3: {
    bottom: '30%',
    left: '15%',
    fontSize: 70,
  },
  confetti4: {
    top: '60%',
    right: '10%',
    fontSize: 45,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: Math.min(width * 0.09, 36),
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: Math.min(width * 0.045, 18),
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  scoreContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    minWidth: Math.min(width * 0.8, 320),
  },
  scoreLabel: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 20,
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  percentageText: {
    fontSize: 18,
    fontWeight: '600',
  },
  scoreMessage: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  buttonsContainer: {
    gap: 16,
    paddingTop: 20,
  },
  button: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 12,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  achievementsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  achievementsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 24,
    marginHorizontal: 20,
    alignItems: 'center',
    minWidth: 300,
  },
  achievementsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  achievementIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 14,
    color: '#666',
  },
  closeButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 16,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
}); 