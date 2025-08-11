import { AyahCard } from "@/components/AyahCard";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { QuranService } from "@/services/quranService";
import { Ayah, Surah } from "@/types/quran";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";

export default function SurahScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const navigation = useNavigation();
  const [surah, setSurah] = useState<Surah | null>(null);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (id) {
      loadSurah(Number(id));
    }
  }, [id]);

  useEffect(() => {
    if (surah?.name?.transliteration?.id) {
      navigation.setOptions?.({ title: surah.name.transliteration.id });
    }
  }, [surah]);

  const loadSurah = async (surahNumber: number) => {
    try {
      setLoading(true);
      const data = await QuranService.getSurah(surahNumber);
      console.log("DETAIL SURAH API:", data);
      setSurah(data);
      setAyahs(data.verses);
      if (data.verses && data.verses.length > 0) {
        console.log("CONTOH AYAT:", data.verses[0]);
      }
    } catch (error: any) {
      Alert.alert("Error", "Gagal memuat surah");
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    if (id) {
      setRefreshing(true);
      await loadSurah(Number(id));
      setRefreshing(false);
    }
  };

  // const handleBack = () => {
  //   router.back();
  // };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <ThemedText style={styles.loadingText}>Memuat surah...</ThemedText>
      </ThemedView>
    );
  }

  if (!surah) {
    return (
      <ThemedView style={styles.errorContainer}>
        <ThemedText style={styles.errorText}>Surah tidak ditemukan</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <View style={styles.headerContent}>
          <ThemedText style={styles.surahName}>
            {surah.name?.transliteration?.id}
          </ThemedText>
          <ThemedText style={styles.surahArabic}>
            {surah.name?.short}
          </ThemedText>
          <ThemedText style={styles.surahInfo}>
            {surah.numberOfVerses} ayat •{" "}
            {typeof surah.revelation === "object"
              ? surah.revelation.id
              : surah.revelation}
          </ThemedText>
        </View>
      </ThemedView>

      <FlatList
        data={ayahs}
        keyExtractor={(item, idx) =>
          `${surah.number}-${
            item.number?.insurah ?? item.number?.inquran ?? idx
          }`
        }
        renderItem={({ item }) => (
          <AyahCard
            ayah={item}
            surahNumber={surah.number}
            surahName={surah.name?.transliteration?.id}
          />
        )}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 16,
    color: "#666",
  },
  header: {
    padding: 20,
    backgroundColor: "#4CAF50",
    flexDirection: "row",
    alignItems: "center",
  },
  headerContent: {
    flex: 1,
    alignItems: "center",
  },
  surahName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    marginBottom: 4,
  },
  surahArabic: {
    fontSize: 18,
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: 4,
  },
  surahInfo: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
  },
  listContainer: {
    padding: 16,
  },
});
