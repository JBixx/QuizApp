import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, StatusBar, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withRepeat, 
  withTiming,
  interpolate,
  Extrapolate
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { translations } from '../lib/translations';
import { AchievementsModal } from '../components/AchievementsModal';

const { width, height } = Dimensions.get('window');

const categories = [
  { id: 'countries', title: 'Pays', icon: 'globe-outline', color: '#4CAF50', gradient: ['#4CAF50', '#45a049'] },
  { id: 'cities', title: 'Villes', icon: 'business-outline', color: '#2196F3', gradient: ['#2196F3', '#1976D2'] },
  { id: 'culture', title: 'Culture', icon: 'library-outline', color: '#FF9800', gradient: ['#FF9800', '#F57C00'] },
  { id: 'history', title: 'Histoire', icon: 'time-outline', color: '#9C27B0', gradient: ['#9C27B0', '#7B1FA2'] },
  { id: 'science', title: 'Sciences', icon: 'flask-outline', color: '#00BCD4', gradient: ['#00BCD4', '#0097A7'] },
  { id: 'sports', title: 'Sports', icon: 'football-outline', color: '#E91E63', gradient: ['#E91E63', '#C2185B'] },
];

export default function HomeScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAchievements, setShowAchievements] = useState(false);
  
  // Animation values
  const titleScale = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);
  const cardsTranslateY = useSharedValue(50);
  const floatingAnimation = useSharedValue(0);
  const headerOpacity = useSharedValue(0);

  useEffect(() => {
    // Start animations
    headerOpacity.value = withTiming(1, { duration: 1000 });
    titleScale.value = withSpring(1, { damping: 15, stiffness: 100 });
    subtitleOpacity.value = withTiming(1, { duration: 800 });
    cardsTranslateY.value = withSpring(0, { damping: 15, stiffness: 100 });
    
    // Floating animation
    floatingAnimation.value = withRepeat(
      withTiming(1, { duration: 3000 }),
      -1,
      true
    );
  }, []);

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: titleScale.value }],
  }));

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const cardsAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: cardsTranslateY.value }],
  }));

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
  }));

  const floatingStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      floatingAnimation.value,
      [0, 1],
      [0, -15],
      Extrapolate.CLAMP
    );
    return {
      transform: [{ translateY }],
    };
  });

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setTimeout(() => {
      router.push(`/quiz?category=${categoryId}`);
    }, 300);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <LinearGradient
        colors={['#667eea', '#764ba2', '#f093fb']}
        style={styles.background}
      >
        {/* Animated background pattern */}
        <Animated.View style={[styles.pattern, floatingStyle]}>
          <View style={styles.patternCircle} />
          <View style={[styles.patternCircle, styles.patternCircle2]} />
          <View style={[styles.patternCircle, styles.patternCircle3]} />
          <View style={[styles.patternCircle, styles.patternCircle4]} />
        </Animated.View>

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <Animated.View style={[styles.header, headerAnimatedStyle]}>
            <Animated.View style={[styles.titleContainer, titleAnimatedStyle]}>
              <Text style={styles.title}>{translations.home.title}</Text>
              <Animated.Text style={[styles.subtitle, subtitleAnimatedStyle]}>
                {translations.home.subtitle}
              </Animated.Text>
            </Animated.View>
            
            {/* Achievements Button */}
            <TouchableOpacity
              style={styles.achievementsButton}
              onPress={() => setShowAchievements(true)}
            >
              <LinearGradient
                colors={['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.1)']}
                style={styles.achievementsButtonGradient}
              >
                <Ionicons name="trophy" size={20} color="white" />
                <Text style={styles.achievementsButtonText}>Succès</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Category Cards */}
          <Animated.View style={[styles.categoriesContainer, cardsAnimatedStyle]}>
            {categories.map((category, index) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryCard,
                  selectedCategory === category.id && styles.selectedCard
                ]}
                onPress={() => handleCategorySelect(category.id)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={category.gradient}
                  style={styles.cardGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.cardContent}>
                    <View style={[styles.iconContainer, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
                      <Ionicons name={category.icon as any} size={32} color="white" />
                    </View>
                    <Text style={styles.categoryTitle}>
                      {translations.home.categories[category.id as keyof typeof translations.home.categories]?.title || category.title}
                    </Text>
                    <Text style={styles.categoryDescription}>
                      {translations.home.categories[category.id as keyof typeof translations.home.categories]?.description || `Explorez des faits fascinants sur ${category.title.toLowerCase()}`}
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </Animated.View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>{translations.home.footer}</Text>
          </View>
        </ScrollView>

        {/* Achievements Modal */}
        <AchievementsModal
          visible={showAchievements}
          onClose={() => setShowAchievements(false)}
        />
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
  pattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  patternCircle: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    top: '10%',
    right: -50,
  },
  patternCircle2: {
    width: 150,
    height: 150,
    borderRadius: 75,
    top: '60%',
    left: -30,
  },
  patternCircle3: {
    width: 100,
    height: 100,
    borderRadius: 50,
    top: '30%',
    left: '20%',
  },
  patternCircle4: {
    width: 120,
    height: 120,
    borderRadius: 60,
    top: '80%',
    right: '10%',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: Math.min(width * 0.1, 42),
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
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  achievementsButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  achievementsButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  achievementsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  categoriesContainer: {
    flex: 1,
    gap: 16,
    paddingVertical: 20,
  },
  categoryCard: {
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginBottom: 8,
  },
  selectedCard: {
    transform: [{ scale: 0.95 }],
  },
  cardGradient: {
    padding: 24,
  },
  cardContent: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  categoryTitle: {
    fontSize: Math.min(width * 0.06, 24),
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  categoryDescription: {
    fontSize: Math.min(width * 0.04, 16),
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 20,
  },
  footerText: {
    fontSize: Math.min(width * 0.04, 16),
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
  },
}); 