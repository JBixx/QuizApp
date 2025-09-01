export interface GameStats {
  totalGames: number;
  totalQuestions: number;
  correctAnswers: number;
  totalTime: number;
  bestScore: number;
  averageScore: number;
  categoryStats: { [key: string]: CategoryStats };
  achievements: Achievement[];
}

export interface CategoryStats {
  gamesPlayed: number;
  questionsAnswered: number;
  correctAnswers: number;
  bestScore: number;
  averageScore: number;
  totalTime: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
  progress?: number;
  maxProgress?: number;
}

export interface GameResult {
  category: string;
  score: number;
  totalQuestions: number;
  timeSpent: number;
  date: Date;
  difficulty: string;
}

class StatsManager {
  private static instance: StatsManager;
  private stats: GameStats;

  private constructor() {
    this.stats = this.loadStats();
  }

  static getInstance(): StatsManager {
    if (!StatsManager.instance) {
      StatsManager.instance = new StatsManager();
    }
    return StatsManager.instance;
  }

  private loadStats(): GameStats {
    try {
      const saved = localStorage.getItem('quizStats');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Convertir les dates string en objets Date
        if (parsed.achievements) {
          parsed.achievements.forEach((achievement: Achievement) => {
            if (achievement.unlockedAt) {
              achievement.unlockedAt = new Date(achievement.unlockedAt);
            }
          });
        }
        return parsed;
      }
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques:', error);
    }

    return this.getDefaultStats();
  }

  private getDefaultStats(): GameStats {
    return {
      totalGames: 0,
      totalQuestions: 0,
      correctAnswers: 0,
      totalTime: 0,
      bestScore: 0,
      averageScore: 0,
      categoryStats: {},
      achievements: this.getDefaultAchievements()
    };
  }

  private getDefaultAchievements(): Achievement[] {
    return [
      {
        id: 'first_game',
        name: 'Première Partie',
        description: 'Jouez votre première partie',
        icon: '🎮',
        unlocked: false,
        progress: 0,
        maxProgress: 1
      },
      {
        id: 'first_win',
        name: 'Première Victoire',
        description: 'Gagnez votre première partie',
        icon: '🏆',
        unlocked: false,
        progress: 0,
        maxProgress: 1
      },
      {
        id: 'perfect_score',
        name: 'Score Parfait',
        description: 'Obtenez un score parfait (100%)',
        icon: '⭐',
        unlocked: false,
        progress: 0,
        maxProgress: 1
      },
      {
        id: 'speed_runner',
        name: 'Coureur de Vitesse',
        description: 'Terminez un quiz en moins de 2 minutes',
        icon: '⚡',
        unlocked: false,
        progress: 0,
        maxProgress: 1
      },
      {
        id: 'survivor',
        name: 'Survivant',
        description: 'Terminez un quiz avec une seule vie restante',
        icon: '💪',
        unlocked: false,
        progress: 0,
        maxProgress: 1
      },
      {
        id: 'category_master',
        name: 'Maître de Catégorie',
        description: 'Gagnez dans toutes les catégories',
        icon: '👑',
        unlocked: false,
        progress: 0,
        maxProgress: 6
      },
      {
        id: 'dedicated_player',
        name: 'Joueur Dévoué',
        description: 'Jouez 50 parties',
        icon: '🎯',
        unlocked: false,
        progress: 0,
        maxProgress: 50
      },
      {
        id: 'knowledge_seeker',
        name: 'Chercheur de Connaissances',
        description: 'Répondez à 500 questions',
        icon: '📚',
        unlocked: false,
        progress: 0,
        maxProgress: 500
      }
    ];
  }

  private saveStats(): void {
    try {
      localStorage.setItem('quizStats', JSON.stringify(this.stats));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des statistiques:', error);
    }
  }

  addGameResult(result: GameResult): void {
    // Mettre à jour les statistiques générales
    this.stats.totalGames++;
    this.stats.totalQuestions += result.totalQuestions;
    this.stats.correctAnswers += result.score;
    this.stats.totalTime += result.timeSpent;

    // Mettre à jour le meilleur score
    const scorePercentage = (result.score / result.totalQuestions) * 100;
    if (scorePercentage > this.stats.bestScore) {
      this.stats.bestScore = scorePercentage;
    }

    // Calculer le score moyen
    this.stats.averageScore = (this.stats.correctAnswers / this.stats.totalQuestions) * 100;

    // Mettre à jour les statistiques par catégorie
    if (!this.stats.categoryStats[result.category]) {
      this.stats.categoryStats[result.category] = {
        gamesPlayed: 0,
        questionsAnswered: 0,
        correctAnswers: 0,
        bestScore: 0,
        averageScore: 0,
        totalTime: 0
      };
    }

    const categoryStats = this.stats.categoryStats[result.category];
    categoryStats.gamesPlayed++;
    categoryStats.questionsAnswered += result.totalQuestions;
    categoryStats.correctAnswers += result.score;
    categoryStats.totalTime += result.timeSpent;

    if (scorePercentage > categoryStats.bestScore) {
      categoryStats.bestScore = scorePercentage;
    }

    categoryStats.averageScore = (categoryStats.correctAnswers / categoryStats.questionsAnswered) * 100;

    // Vérifier les succès
    this.checkAchievements(result);

    this.saveStats();
  }

  private checkAchievements(result: GameResult): void {
    const achievements = this.stats.achievements;

    // Première partie
    this.updateAchievement('first_game', 1);

    // Première victoire
    if (result.score > 0) {
      this.updateAchievement('first_win', 1);
    }

    // Score parfait
    if (result.score === result.totalQuestions) {
      this.updateAchievement('perfect_score', 1);
    }

    // Coureur de vitesse (moins de 2 minutes)
    if (result.timeSpent < 120) {
      this.updateAchievement('speed_runner', 1);
    }

    // Survivant (une seule vie restante)
    if (result.score === result.totalQuestions - 1) {
      this.updateAchievement('survivor', 1);
    }

    // Maître de catégorie
    const unlockedCategories = Object.keys(this.stats.categoryStats).length;
    this.updateAchievement('category_master', unlockedCategories);

    // Joueur dévoué
    this.updateAchievement('dedicated_player', this.stats.totalGames);

    // Chercheur de connaissances
    this.updateAchievement('knowledge_seeker', this.stats.totalQuestions);
  }

  private updateAchievement(achievementId: string, progress: number): void {
    const achievement = this.stats.achievements.find(a => a.id === achievementId);
    if (achievement && !achievement.unlocked) {
      achievement.progress = Math.min(progress, achievement.maxProgress || 1);
      
      if (achievement.progress >= (achievement.maxProgress || 1)) {
        achievement.unlocked = true;
        achievement.unlockedAt = new Date();
        console.log(`🎉 Succès débloqué: ${achievement.name}`);
      }
    }
  }

  getStats(): GameStats {
    return { ...this.stats };
  }

  getCategoryStats(category: string): CategoryStats | null {
    return this.stats.categoryStats[category] || null;
  }

  getUnlockedAchievements(): Achievement[] {
    return this.stats.achievements.filter(a => a.unlocked);
  }

  getLockedAchievements(): Achievement[] {
    return this.stats.achievements.filter(a => !a.unlocked);
  }

  resetStats(): void {
    this.stats = this.getDefaultStats();
    this.saveStats();
  }

  getAccuracy(): number {
    if (this.stats.totalQuestions === 0) return 0;
    return (this.stats.correctAnswers / this.stats.totalQuestions) * 100;
  }

  getAverageTimePerQuestion(): number {
    if (this.stats.totalQuestions === 0) return 0;
    return this.stats.totalTime / this.stats.totalQuestions;
  }

  getTotalPlayTime(): string {
    const hours = Math.floor(this.stats.totalTime / 3600);
    const minutes = Math.floor((this.stats.totalTime % 3600) / 60);
    const seconds = this.stats.totalTime % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${seconds}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    } else {
      return `${seconds}s`;
    }
  }
}

export const statsManager = StatsManager.getInstance(); 