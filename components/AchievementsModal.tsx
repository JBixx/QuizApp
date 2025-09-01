import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { translations } from '../lib/translations';
import { statsManager, Achievement } from '../lib/stats';

const { width } = Dimensions.get('window');

interface AchievementsModalProps {
  visible: boolean;
  onClose: () => void;
}

export function AchievementsModal({ visible, onClose }: AchievementsModalProps) {
  const stats = statsManager.getStats();
  const unlockedAchievements = statsManager.getUnlockedAchievements();
  const lockedAchievements = statsManager.getLockedAchievements();

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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
              <Text style={styles.title}>{translations.features.achievements.title}</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
              {/* Progress Summary */}
              <View style={styles.progressCard}>
                <Text style={styles.progressTitle}>Progression</Text>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { width: `${(unlockedAchievements.length / stats.achievements.length) * 100}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.progressText}>
                  {unlockedAchievements.length} / {stats.achievements.length} succès débloqués
                </Text>
              </View>

              {/* Unlocked Achievements */}
              {unlockedAchievements.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Succès Débloqués</Text>
                  {unlockedAchievements.map((achievement) => (
                    <View key={achievement.id} style={styles.achievementItem}>
                      <View style={styles.achievementIconContainer}>
                        <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                        <View style={styles.unlockedBadge}>
                          <Ionicons name="checkmark" size={12} color="white" />
                        </View>
                      </View>
                      <View style={styles.achievementInfo}>
                        <Text style={styles.achievementName}>{achievement.name}</Text>
                        <Text style={styles.achievementDescription}>{achievement.description}</Text>
                        {achievement.unlockedAt && (
                          <Text style={styles.achievementDate}>
                            Débloqué le {formatDate(achievement.unlockedAt)}
                          </Text>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              )}

              {/* Locked Achievements */}
              {lockedAchievements.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Succès à Débloquer</Text>
                  {lockedAchievements.map((achievement) => (
                    <View key={achievement.id} style={styles.achievementItem}>
                      <View style={styles.achievementIconContainer}>
                        <Text style={[styles.achievementIcon, styles.lockedIcon]}>{achievement.icon}</Text>
                        <View style={styles.lockedBadge}>
                          <Ionicons name="lock-closed" size={12} color="white" />
                        </View>
                      </View>
                      <View style={styles.achievementInfo}>
                        <Text style={[styles.achievementName, styles.lockedText]}>{achievement.name}</Text>
                        <Text style={[styles.achievementDescription, styles.lockedText]}>{achievement.description}</Text>
                        {achievement.maxProgress && achievement.progress !== undefined && (
                          <View style={styles.progressContainer}>
                            <View style={styles.miniProgressBar}>
                              <View 
                                style={[
                                  styles.miniProgressFill, 
                                  { width: `${(achievement.progress / achievement.maxProgress) * 100}%` }
                                ]} 
                              />
                            </View>
                            <Text style={styles.progressLabel}>
                              {achievement.progress} / {achievement.maxProgress}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              )}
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
  progressCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 12,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
  },
  achievementItem: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  achievementIconContainer: {
    position: 'relative',
    marginRight: 16,
  },
  achievementIcon: {
    fontSize: 32,
  },
  lockedIcon: {
    opacity: 0.5,
  },
  unlockedBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockedBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#666',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  achievementInfo: {
    flex: 1,
  },
  achievementName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  achievementDate: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  lockedText: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  miniProgressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  miniProgressFill: {
    height: '100%',
    backgroundColor: '#FF9800',
    borderRadius: 2,
  },
  progressLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    minWidth: 40,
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