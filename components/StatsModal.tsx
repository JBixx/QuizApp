import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { translations } from '../lib/translations';
import { statsManager } from '../lib/stats';

const { width } = Dimensions.get('window');

interface StatsModalProps {
  visible: boolean;
  onClose: () => void;
  score: number;
  total: number;
  category: string;
}

export function StatsModal({ visible, onClose, score, total, category }: StatsModalProps) {
  const percentage = Math.round((score / total) * 100);
  const correctAnswers = score;
  const wrongAnswers = total - score;
  const stats = statsManager.getStats();
  const categoryStats = statsManager.getCategoryStats(category);

  const getPerformanceLevel = () => {
    if (percentage >= 90) return { level: 'Excellent', color: '#4CAF50', icon: '🏆' };
    if (percentage >= 80) return { level: 'Très Bien', color: '#4CAF50', icon: '🎉' };
    if (percentage >= 70) return { level: 'Bon', color: '#FF9800', icon: '👍' };
    if (percentage >= 60) return { level: 'Correct', color: '#FF9800', icon: '😊' };
    return { level: 'À Améliorer', color: '#f44336', icon: '💪' };
  };

  const performance = getPerformanceLevel();

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={['#667eea', '#764ba2', '#f093fb']}
            style={styles.modalContent}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>{translations.stats.title}</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
              {/* Performance Summary */}
              <View style={styles.performanceCard}>
                <Text style={styles.performanceIcon}>{performance.icon}</Text>
                <Text style={[styles.performanceLevel, { color: performance.color }]}>
                  {performance.level}
                </Text>
                <Text style={styles.performanceText}>
                  Vous avez obtenu {percentage}% de précision
                </Text>
              </View>

              {/* Score Breakdown */}
              <View style={styles.scoreBreakdown}>
                <View style={styles.scoreItem}>
                  <View style={[styles.scoreCircle, { backgroundColor: '#4CAF50' }]}>
                    <Text style={styles.scoreNumber}>{correctAnswers}</Text>
                  </View>
                  <Text style={styles.scoreLabel}>Correctes</Text>
                </View>

                <View style={styles.scoreItem}>
                  <View style={[styles.scoreCircle, { backgroundColor: '#f44336' }]}>
                    <Text style={styles.scoreNumber}>{wrongAnswers}</Text>
                  </View>
                  <Text style={styles.scoreLabel}>Incorrectes</Text>
                </View>

                <View style={styles.scoreItem}>
                  <View style={[styles.scoreCircle, { backgroundColor: '#2196F3' }]}>
                    <Text style={styles.scoreNumber}>{total}</Text>
                  </View>
                  <Text style={styles.scoreLabel}>Total</Text>
                </View>
              </View>

              {/* Global Stats */}
              <View style={styles.detailedStats}>
                <Text style={styles.sectionTitle}>Statistiques Globales</Text>
                
                <View style={styles.statRow}>
                  <Text style={styles.statLabel}>{translations.stats.totalGames}</Text>
                  <Text style={styles.statValue}>{stats.totalGames}</Text>
                </View>

                <View style={styles.statRow}>
                  <Text style={styles.statLabel}>{translations.stats.averageScore}</Text>
                  <Text style={styles.statValue}>{Math.round(stats.averageScore)}%</Text>
                </View>

                <View style={styles.statRow}>
                  <Text style={styles.statLabel}>{translations.stats.bestScore}</Text>
                  <Text style={styles.statValue}>{Math.round(stats.bestScore)}%</Text>
                </View>

                <View style={styles.statRow}>
                  <Text style={styles.statLabel}>{translations.stats.totalQuestions}</Text>
                  <Text style={styles.statValue}>{stats.totalQuestions}</Text>
                </View>

                <View style={styles.statRow}>
                  <Text style={styles.statLabel}>{translations.stats.correctAnswers}</Text>
                  <Text style={styles.statValue}>{stats.correctAnswers}</Text>
                </View>

                <View style={styles.statRow}>
                  <Text style={styles.statLabel}>{translations.stats.accuracy}</Text>
                  <Text style={styles.statValue}>{Math.round(statsManager.getAccuracy())}%</Text>
                </View>

                <View style={styles.statRow}>
                  <Text style={styles.statLabel}>{translations.stats.timeSpent}</Text>
                  <Text style={styles.statValue}>{statsManager.getTotalPlayTime()}</Text>
                </View>
              </View>

              {/* Category Stats */}
              {categoryStats && (
                <View style={styles.detailedStats}>
                  <Text style={styles.sectionTitle}>
                    Statistiques - {translations.home.categories[category as keyof typeof translations.home.categories]?.title || category}
                  </Text>
                  
                  <View style={styles.statRow}>
                    <Text style={styles.statLabel}>Parties jouées</Text>
                    <Text style={styles.statValue}>{categoryStats.gamesPlayed}</Text>
                  </View>

                  <View style={styles.statRow}>
                    <Text style={styles.statLabel}>Score moyen</Text>
                    <Text style={styles.statValue}>{Math.round(categoryStats.averageScore)}%</Text>
                  </View>

                  <View style={styles.statRow}>
                    <Text style={styles.statLabel}>Meilleur score</Text>
                    <Text style={styles.statValue}>{Math.round(categoryStats.bestScore)}%</Text>
                  </View>

                  <View style={styles.statRow}>
                    <Text style={styles.statLabel}>Questions répondues</Text>
                    <Text style={styles.statValue}>{categoryStats.questionsAnswered}</Text>
                  </View>
                </View>
              )}

              {/* Achievements */}
              <View style={styles.achievementsSection}>
                <Text style={styles.sectionTitle}>{translations.features.achievements.title}</Text>
                <View style={styles.achievementsGrid}>
                  {stats.achievements.slice(0, 6).map((achievement) => (
                    <View key={achievement.id} style={styles.achievementItem}>
                      <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                      <Text style={[
                        styles.achievementName,
                        !achievement.unlocked && styles.achievementLocked
                      ]}>
                        {achievement.name}
                      </Text>
                      {achievement.unlocked && (
                        <Text style={styles.achievementUnlocked}>✓</Text>
                      )}
                    </View>
                  ))}
                </View>
              </View>

              {/* Tips */}
              <View style={styles.tipsSection}>
                <Text style={styles.sectionTitle}>Conseils d'Amélioration</Text>
                <View style={styles.tipItem}>
                  <Ionicons name="bulb-outline" size={20} color="#FFD700" />
                  <Text style={styles.tipText}>
                    Revoyez les questions incorrectes pour apprendre de vos erreurs
                  </Text>
                </View>
                <View style={styles.tipItem}>
                  <Ionicons name="time-outline" size={20} color="#FFD700" />
                  <Text style={styles.tipText}>
                    Prenez le temps de lire attentivement les questions
                  </Text>
                </View>
                <View style={styles.tipItem}>
                  <Ionicons name="refresh-outline" size={20} color="#FFD700" />
                  <Text style={styles.tipText}>
                    Entraînez-vous régulièrement pour améliorer vos connaissances
                  </Text>
                </View>
              </View>
            </ScrollView>

            {/* Action Button */}
            <TouchableOpacity onPress={onClose} style={styles.actionButton}>
              <LinearGradient
                colors={['#4CAF50', '#45a049']}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>{translations.stats.close}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    maxWidth: 400,
    maxHeight: '80%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  modalContent: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
  },
  title: {
    fontSize: Math.min(width * 0.06, 24),
    fontWeight: 'bold',
    color: 'white',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    flex: 1,
    padding: 20,
  },
  performanceCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
  },
  performanceIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  performanceLevel: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  performanceText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  scoreBreakdown: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  scoreItem: {
    alignItems: 'center',
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  scoreNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  scoreLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  detailedStats: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  statLabel: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  achievementsSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementItem: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    position: 'relative',
  },
  achievementIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  achievementName: {
    fontSize: 12,
    color: 'white',
    textAlign: 'center',
    fontWeight: '500',
  },
  achievementLocked: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  achievementUnlocked: {
    position: 'absolute',
    top: 8,
    right: 8,
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  tipsSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
  },
  actionButton: {
    margin: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
}); 