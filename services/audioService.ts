import { Audio } from 'expo-av';
import { QuranService } from './quranService';

export class AudioService {
  private static sound: Audio.Sound | null = null;
  private static isPlaying = false;
  private static currentAyah: { surahNumber: number; ayahNumber: number } | null = null;

  // Memuat dan memutar audio ayat
  static async playAyah(surahNumber: number, ayahNumber: number): Promise<void> {
    try {
      // Hentikan audio yang sedang diputar
      await this.stopAudio();

      // Buat URL audio
      const audioUrl = QuranService.getAudioUrl(surahNumber, ayahNumber);

      // Muat audio
      const { sound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true }
      );

      this.sound = sound;
      this.isPlaying = true;
      this.currentAyah = { surahNumber, ayahNumber };

      // Set up event listeners
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          this.isPlaying = false;
        }
      });

    } catch (error) {
      console.error('Error playing ayah:', error);
      // Jangan throw error, hanya log saja
    }
  }

  // Jeda audio
  static async pauseAudio(): Promise<void> {
    try {
      if (this.sound && this.isPlaying) {
        await this.sound.pauseAsync();
        this.isPlaying = false;
      }
    } catch (error) {
      console.error('Error pausing audio:', error);
    }
  }

  // Lanjutkan audio
  static async resumeAudio(): Promise<void> {
    try {
      if (this.sound && !this.isPlaying) {
        await this.sound.playAsync();
        this.isPlaying = true;
      }
    } catch (error) {
      console.error('Error resuming audio:', error);
    }
  }

  // Hentikan audio
  static async stopAudio(): Promise<void> {
    try {
      if (this.sound) {
        await this.sound.stopAsync();
        await this.sound.unloadAsync();
        this.sound = null;
        this.isPlaying = false;
        this.currentAyah = null;
      }
    } catch (error) {
      console.error('Error stopping audio:', error);
    }
  }

  // Cek status pemutaran
  static getPlaybackStatus(): {
    isPlaying: boolean;
    currentAyah: { surahNumber: number; ayahNumber: number } | null;
  } {
    return {
      isPlaying: this.isPlaying,
      currentAyah: this.currentAyah,
    };
  }

  // Set volume
  static async setVolume(volume: number): Promise<void> {
    try {
      if (this.sound) {
        await this.sound.setVolumeAsync(volume);
      }
    } catch (error) {
      console.error('Error setting volume:', error);
    }
  }

  // Cleanup saat aplikasi ditutup
  static async cleanup(): Promise<void> {
    await this.stopAudio();
  }
} 