import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming,
  runOnJS
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { ProgressBar } from '../components/ProgressBar';
import { Timer } from '../components/Timer';
import { SoundEffects } from '../components/SoundEffects';
import { translations } from '../lib/translations';
import { getRandomQuestions, Question } from '../lib/questions';
import { statsManager, GameResult } from '../lib/stats';

const { width, height } = Dimensions.get('window');

export default function QuizScreen() {
  const { category } = useLocalSearchParams();
  const router = useRouter();
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameOver, setGameOver] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);
  const [totalTime, setTotalTime] = useState(0);
  
  const question = questions[currentQuestion];
  
  // Animation values
  const questionScale = useSharedValue(0);
  const optionsTranslateY = useSharedValue(50);
  const feedbackOpacity = useSharedValue(0);
  const scoreScale = useSharedValue(1);
  
  const questionAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: questionScale.value }],
  }));
  
  const optionsAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: optionsTranslateY.value }],
  }));
  
  const feedbackAnimatedStyle = useAnimatedStyle(() => ({
    opacity: feedbackOpacity.value,
  }));

  const scoreAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scoreScale.value }],
  }));

  useEffect(() => {
    // Charger les questions
    const quizQuestions = getRandomQuestions(category as string, 8);
    setQuestions(quizQuestions);
    setStartTime(Date.now());
  }, [category]);

  useEffect(() => {
    if (questions.length === 0) return;
    
    // Start animations for new question
    questionScale.value = withSpring(1, { damping: 15, stiffness: 100 });
    optionsTranslateY.value = withSpring(0, { damping: 15, stiffness: 100 });
    feedbackOpacity.value = 0;
    
    // Reset timer
    setTimeLeft(30);
  }, [currentQuestion, questions]);

  useEffect(() => {
    if (timeLeft <= 0 && !gameOver && questions.length > 0) {
      handleTimeUp();
    }
  }, [timeLeft, gameOver, questions]);

  const handleTimeUp = () => {
    SoundEffects.playWrongAnswer();
    setLives(prev => prev - 1);
    setShowResult(true);
    feedbackOpacity.value = withTiming(1, { duration: 300 });
    
    setTimeout(() => {
      nextQuestion();
    }, 2000);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null || gameOver) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === question.correct) {
      SoundEffects.playCorrectAnswer();
      setScore(prev => prev + 1);
      scoreScale.value = withSpring(1.2, { damping: 10, stiffness: 200 });
      setTimeout(() => {
        scoreScale.value = withSpring(1, { damping: 15, stiffness: 100 });
      }, 200);
      feedbackOpacity.value = withTiming(1, { duration: 300 });
    } else {
      SoundEffects.playWrongAnswer();
      setLives(prev => prev - 1);
      feedbackOpacity.value = withTiming(1, { duration: 300 });
    }
    
    setTimeout(() => {
      nextQuestion();
    }, 2000);
  };

  const nextQuestion = () => {
    if (lives <= 1) {
      setGameOver(true);
      const endTime = Date.now();
      const gameTime = Math.floor((endTime - startTime) / 1000);
      setTotalTime(gameTime);
      
      // Sauvegarder les statistiques
      const gameResult: GameResult = {
        category: category as string,
        score,
        totalQuestions: questions.length,
        timeSpent: gameTime,
        date: new Date(),
        difficulty: 'medium'
      };
      statsManager.addGameResult(gameResult);
      
      setTimeout(() => {
        router.push({
          pathname: '/result',
          params: { 
            score: score.toString(),
            total: questions.length.toString(),
            category: category as string,
            time: gameTime.toString()
          }
        });
      }, 1000);
      return;
    }
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameOver(true);
      const endTime = Date.now();
      const gameTime = Math.floor((endTime - startTime) / 1000);
      setTotalTime(gameTime);
      
      // Sauvegarder les statistiques
      const gameResult: GameResult = {
        category: category as string,
        score,
        totalQuestions: questions.length,
        timeSpent: gameTime,
        date: new Date(),
        difficulty: 'medium'
      };
      statsManager.addGameResult(gameResult);
      
      setTimeout(() => {
        router.push({
          pathname: '/result',
          params: { 
            score: score.toString(),
            total: questions.length.toString(),
            category: category as string,
            time: gameTime.toString()
          }
        });
      }, 1000);
    }
  };

  const getOptionStyle = (index: number) => {
    if (selectedAnswer === null) {
      return styles.option;
    }
    
    if (index === question.correct) {
      return [styles.option, styles.correctOption];
    }
    
    if (selectedAnswer === index && index !== question.correct) {
      return [styles.option, styles.wrongOption];
    }
    
    return styles.option;
  };

  if (questions.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.background}
        >
          <Text style={styles.loadingText}>{translations.common.loading}</Text>
        </LinearGradient>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2', '#f093fb']}
        style={styles.background}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            
            <View style={styles.livesContainer}>
              {[...Array(3)].map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.life,
                    index >= lives && styles.lifeLost
                  ]}
                >
                  <Ionicons 
                    name="heart" 
                    size={20} 
                    color={index >= lives ? "#666" : "#ff4757"} 
                  />
                </View>
              ))}
            </View>
          </View>
          
          <ProgressBar 
            current={currentQuestion + 1} 
            total={questions.length} 
          />
          
          <Timer 
            timeLeft={timeLeft} 
            setTimeLeft={setTimeLeft}
            isActive={!showResult && !gameOver}
          />
        </View>

        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Question */}
          <View style={styles.questionContainer}>
            <Animated.View style={[styles.questionCard, questionAnimatedStyle]}>
              <Text style={styles.questionNumber}>
                {translations.quiz.question} {currentQuestion + 1} {translations.quiz.of} {questions.length}
              </Text>
              <Text style={styles.questionText}>{question.question}</Text>
              <View style={styles.difficultyContainer}>
                <Text style={[styles.difficultyText, { color: getDifficultyColor(question.difficulty) }]}>
                  {translations.features.difficulty[question.difficulty]}
                </Text>
              </View>
            </Animated.View>
          </View>

          {/* Options */}
          <Animated.View style={[styles.optionsContainer, optionsAnimatedStyle]}>
            {question.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={getOptionStyle(index)}
                onPress={() => handleAnswerSelect(index)}
                disabled={selectedAnswer !== null || gameOver}
                activeOpacity={0.8}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </Animated.View>
        </ScrollView>

        {/* Feedback */}
        {showResult && (
          <Animated.View style={[styles.feedbackContainer, feedbackAnimatedStyle]}>
            <View style={styles.feedbackCard}>
              <Ionicons 
                name={selectedAnswer === question.correct ? "checkmark-circle" : "close-circle"} 
                size={48} 
                color={selectedAnswer === question.correct ? "#4CAF50" : "#f44336"} 
              />
              <Text style={styles.feedbackText}>
                {selectedAnswer === question.correct ? translations.quiz.correct : translations.quiz.wrong}
              </Text>
              <Text style={styles.explanationText}>{question.explanation}</Text>
            </View>
          </Animated.View>
        )}

        {/* Score */}
        <Animated.View style={[styles.scoreContainer, scoreAnimatedStyle]}>
          <Text style={styles.scoreText}>{translations.quiz.score}: {score}</Text>
        </Animated.View>
      </LinearGradient>
    </View>
  );
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'easy': return '#4CAF50';
    case 'medium': return '#FF9800';
    case 'hard': return '#f44336';
    default: return '#4CAF50';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: 'white',
    fontWeight: '500',
  },
  background: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  livesContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  life: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lifeLost: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  questionContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    minHeight: 200,
  },
  questionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  questionNumber: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 12,
    textAlign: 'center',
  },
  questionText: {
    fontSize: Math.min(width * 0.06, 24),
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 16,
  },
  difficultyContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  difficultyText: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  optionsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 12,
  },
  option: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  correctOption: {
    backgroundColor: 'rgba(76, 175, 80, 0.3)',
    borderColor: '#4CAF50',
  },
  wrongOption: {
    backgroundColor: 'rgba(244, 67, 54, 0.3)',
    borderColor: '#f44336',
  },
  optionText: {
    fontSize: Math.min(width * 0.045, 18),
    color: 'white',
    textAlign: 'center',
    fontWeight: '500',
  },
  feedbackContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  feedbackCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    marginHorizontal: 40,
  },
  feedbackText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 12,
  },
  explanationText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  scoreContainer: {
    position: 'absolute',
    top: 120,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
}); 