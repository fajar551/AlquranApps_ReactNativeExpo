import { SearchBar } from "@/components/SearchBar";
import { SurahCard } from "@/components/SurahCard";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { QuranService } from "@/services/quranService";
import { Surah } from "@/types/quran";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [filteredSurahs, setFilteredSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadSurahs();
  }, []);

  useEffect(() => {
    filterSurahs();
  }, [searchQuery, surahs]);

  const loadSurahs = async () => {
    try {
      setLoading(true);
      const data = await QuranService.getSurahs();
      console.log("DATA SURAH:", data);
      setSurahs(data);
    } catch (error) {
      Alert.alert("Error", "Gagal memuat daftar surah");
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSurahs();
    setRefreshing(false);
  };

  const filterSurahs = () => {
    if (!searchQuery.trim()) {
      setFilteredSurahs(surahs);
      return;
    }

    const filtered = surahs.filter(
      (surah) =>
        surah.name?.transliteration?.id
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        surah.name?.short?.includes(searchQuery) ||
        surah.name?.translation?.id
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase())
    );
    setFilteredSurahs(filtered);
  };

  const handleSurahPress = (surah: Surah) => {
    console.log("SURAH YANG DIKLIK:", surah);
    router.push(`/surah/${surah.number}`);
  };

  const handleSearch = () => {
    filterSurahs();
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <ThemedText style={styles.loadingText}>Memuat Al-Quran...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText style={styles.title}>Robiah Quran</ThemedText>
        <ThemedText style={styles.subtitle}>by Fajar Habib Zaelani</ThemedText>
      </ThemedView>

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSearch={handleSearch}
        placeholder="Cari surah..."
      />

      <FlatList
        data={filteredSurahs?.filter(Boolean) ?? []}
        keyExtractor={(item, idx) => item?.number?.toString() || `surah-${idx}`}
        renderItem={({ item }) =>
          item ? <SurahCard surah={item} onPress={handleSurahPress} /> : null
        }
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
  header: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#4CAF50",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.8)",
  },
  listContainer: {
    padding: 16,
  },
});
