export interface Surah {
  number: number;
  name: {
    short: string;
    long: string;
    transliteration: {
      en: string;
      id: string;
    };
    translation: {
      en: string;
      id: string;
    };
  };
  numberOfVerses: number;
  revelation: {
    arab: string;
    en: string;
    id: string;
  } | string;
  tafsir: {
    id: string;
  };
}

export interface Ayah {
  number: {
    inQuran?: number;
    inSurah?: number;
    inquran?: number;
    insurah?: number;
  };
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizb_quarter: number;
  sajda: {
    id: boolean;
    recommended: boolean;
    obligatory: boolean;
  };
  text: {
    arab: string;
    transliteration: {
      en: string;
    };
  };
  translation: {
    en: string;
    id: string;
  };
  audio: {
    primary: string;
    secondary: string[];
  };
  tafsir: {
    id: {
      short: string;
      long: string;
    };
  };
}

export interface Juz {
  juz: number;
  juz_start_surah: number;
  juz_start_ayah: number;
  juz_end_surah: number;
  juz_end_ayah: number;
  juz_start_surah_name: string;
  juz_end_surah_name: string;
  total_ayahs: number;
}

export interface QuranData {
  surahs: Surah[];
  juzs: Juz[];
}

export interface Bookmark {
  id: string;
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  ayahText: string;
  timestamp: number;
} 