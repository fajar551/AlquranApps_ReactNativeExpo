import AsyncStorage from '@react-native-async-storage/async-storage';
import { Bookmark } from '../types/quran';

const BOOKMARK_KEY = 'quran_bookmarks';

export class BookmarkService {
  // Mengambil semua bookmark
  static async getBookmarks(): Promise<Bookmark[]> {
    try {
      const bookmarksJson = await AsyncStorage.getItem(BOOKMARK_KEY);
      if (bookmarksJson) {
        return JSON.parse(bookmarksJson);
      }
      return [];
    } catch (error) {
      console.error('Error getting bookmarks:', error);
      return [];
    }
  }

  // Menambah bookmark baru
  static async addBookmark(bookmark: Omit<Bookmark, 'id' | 'timestamp'>): Promise<void> {
    try {
      const bookmarks = await this.getBookmarks();
      const newBookmark: Bookmark = {
        ...bookmark,
        id: `${bookmark.surahNumber}-${bookmark.ayahNumber}-${Date.now()}`,
        timestamp: Date.now(),
      };

      // Cek apakah bookmark sudah ada
      const existingIndex = bookmarks.findIndex(
        b => b.surahNumber === bookmark.surahNumber && b.ayahNumber === bookmark.ayahNumber
      );

      if (existingIndex >= 0) {
        bookmarks[existingIndex] = newBookmark;
      } else {
        bookmarks.push(newBookmark);
      }

      await AsyncStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarks));
    } catch (error) {
      console.error('Error adding bookmark:', error);
      throw error;
    }
  }

  // Menghapus bookmark
  static async removeBookmark(id: string): Promise<void> {
    try {
      const bookmarks = await this.getBookmarks();
      const filteredBookmarks = bookmarks.filter(bookmark => bookmark.id !== id);
      await AsyncStorage.setItem(BOOKMARK_KEY, JSON.stringify(filteredBookmarks));
    } catch (error) {
      console.error('Error removing bookmark:', error);
      throw error;
    }
  }

  // Cek apakah ayat sudah di-bookmark
  static async isBookmarked(surahNumber: number, ayahNumber: number): Promise<boolean> {
    try {
      const bookmarks = await this.getBookmarks();
      return bookmarks.some(
        bookmark => bookmark.surahNumber === surahNumber && bookmark.ayahNumber === ayahNumber
      );
    } catch (error) {
      console.error('Error checking bookmark status:', error);
      return false;
    }
  }

  // Mengambil bookmark berdasarkan surah dan ayat
  static async getBookmark(surahNumber: number, ayahNumber: number): Promise<Bookmark | null> {
    try {
      const bookmarks = await this.getBookmarks();
      return bookmarks.find(
        bookmark => bookmark.surahNumber === surahNumber && bookmark.ayahNumber === ayahNumber
      ) || null;
    } catch (error) {
      console.error('Error getting bookmark:', error);
      return null;
    }
  }
} 