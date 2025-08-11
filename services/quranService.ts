import axios from 'axios';
import { Ayah, Juz, Surah } from '../types/quran';

const BASE_URL = 'https://api.quran.gading.dev';

export class QuranService {
  // Mengambil daftar semua surah
  static async getSurahs(): Promise<Surah[]> {
    try {
      const response = await axios.get(`${BASE_URL}/surah`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching surahs:', error);
      throw error;
    }
  }

  // Mengambil detail surah berdasarkan nomor
  static async getSurah(number: number): Promise<Surah & { verses: Ayah[] }> {
    try {
      const response = await axios.get(`${BASE_URL}/surah/${number}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching surah ${number}:`, error);
      throw error;
    }
  }

  // Mengambil daftar juz
  static async getJuzs(): Promise<Juz[]> {
    try {
      const response = await axios.get(`${BASE_URL}/juz`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching juzs:', error);
      throw error;
    }
  }

  // Mengambil detail juz berdasarkan nomor
  static async getJuz(number: number): Promise<{ juz: Juz; ayahs: Ayah[] }> {
    try {
      const response = await axios.get(`${BASE_URL}/juz/${number}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching juz ${number}:`, error);
      throw error;
    }
  }

  // Mengambil ayat berdasarkan nomor surah dan ayat
  static async getAyah(surahNumber: number, ayahNumber: number): Promise<Ayah> {
    try {
      const response = await axios.get(`${BASE_URL}/ayah/${surahNumber}:${ayahNumber}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching ayah ${surahNumber}:${ayahNumber}:`, error);
      throw error;
    }
  }

  // Mencari ayat berdasarkan kata kunci
  static async searchAyah(query: string): Promise<Ayah[]> {
    try {
      const response = await axios.get(`${BASE_URL}/search/${encodeURIComponent(query)}`);
      return response.data.data;
    } catch (error) {
      console.error('Error searching ayah:', error);
      throw error;
    }
  }

  // Mengambil audio ayat
  static getAudioUrl(surahNumber: number, ayahNumber: number, reciter: string = 'mishary'): string {
    return `https://server8.mp3quran.net/${reciter}/${surahNumber.toString().padStart(3, '0')}${ayahNumber.toString().padStart(3, '0')}.mp3`;
  }
} 