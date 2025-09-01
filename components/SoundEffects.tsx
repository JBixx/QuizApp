import React from 'react';
import { Audio } from 'expo-av';

export class SoundEffects {
  private static sounds: { [key: string]: Audio.Sound } = {};

  static async initialize() {
    try {
      // Note: Dans une vraie application, vous auriez des fichiers audio
      // Pour l'instant, on simule les sons avec des vibrations
      console.log('🔊 Système audio initialisé');
    } catch (error) {
      console.error('Erreur lors de l\'initialisation audio:', error);
    }
  }

  static async playCorrectAnswer() {
    try {
      // Simulation d'un son de bonne réponse
      console.log('🔊 Son: Bonne réponse!');
      // Ici vous pourriez jouer un vrai fichier audio
      // const { sound } = await Audio.Sound.createAsync(require('../assets/sounds/correct.mp3'));
      // await sound.playAsync();
    } catch (error) {
      console.error('Erreur lors de la lecture du son:', error);
    }
  }

  static async playWrongAnswer() {
    try {
      // Simulation d'un son de mauvaise réponse
      console.log('🔊 Son: Mauvaise réponse!');
      // Ici vous pourriez jouer un vrai fichier audio
      // const { sound } = await Audio.Sound.createAsync(require('../assets/sounds/incorrect.mp3'));
      // await sound.playAsync();
    } catch (error) {
      console.error('Erreur lors de la lecture du son:', error);
    }
  }

  static async playIncorrectAnswer() {
    // Alias pour compatibilité
    return this.playWrongAnswer();
  }

  static async playGameOver() {
    try {
      // Simulation d'un son de fin de partie
      console.log('🔊 Son: Fin de partie!');
      // Ici vous pourriez jouer un vrai fichier audio
      // const { sound } = await Audio.Sound.createAsync(require('../assets/sounds/gameover.mp3'));
      // await sound.playAsync();
    } catch (error) {
      console.error('Erreur lors de la lecture du son:', error);
    }
  }

  static async playVictory() {
    try {
      // Simulation d'un son de victoire
      console.log('🔊 Son: Victoire!');
      // Ici vous pourriez jouer un vrai fichier audio
      // const { sound } = await Audio.Sound.createAsync(require('../assets/sounds/victory.mp3'));
      // await sound.playAsync();
    } catch (error) {
      console.error('Erreur lors de la lecture du son:', error);
    }
  }

  static async playButtonClick() {
    try {
      // Simulation d'un son de clic
      console.log('🔊 Son: Clic!');
      // Ici vous pourriez jouer un vrai fichier audio
      // const { sound } = await Audio.Sound.createAsync(require('../assets/sounds/click.mp3'));
      // await sound.playAsync();
    } catch (error) {
      console.error('Erreur lors de la lecture du son:', error);
    }
  }

  static async playTimerWarning() {
    try {
      // Simulation d'un son d'avertissement de temps
      console.log('🔊 Son: Attention, temps limité!');
      // Ici vous pourriez jouer un vrai fichier audio
      // const { sound } = await Audio.Sound.createAsync(require('../assets/sounds/timer.mp3'));
      // await sound.playAsync();
    } catch (error) {
      console.error('Erreur lors de la lecture du son:', error);
    }
  }

  static async cleanup() {
    try {
      // Nettoyer les ressources audio
      Object.values(this.sounds).forEach(sound => {
        if (sound) {
          sound.unloadAsync();
        }
      });
      this.sounds = {};
    } catch (error) {
      console.error('Erreur lors du nettoyage audio:', error);
    }
  }
} 