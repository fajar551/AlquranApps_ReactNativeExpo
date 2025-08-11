import { AyahCard } from "@/components/AyahCard";
import { SearchBar } from "@/components/SearchBar";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { QuranService } from "@/services/quranService";
import { Ayah } from "@/types/quran";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet } from "react-native";

export default function SearchScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    try {
      setLoading(true);
      setHasSearched(true);
      const results = await QuranService.searchAyah(searchQuery);
      console.log("Search results:", results); // Debug log
      setSearchResults(results || []);
    } catch (error) {
      console.error("Error searching ayah:", error);
      Alert.alert("Error", "Gagal mencari ayat");
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAyahPress = (ayah: Ayah) => {
    try {
      // Navigate to surah with the specific ayah
      const surahNumber = ayah?.juz || 1;
      router.push(`/surah/${surahNumber}`);
    } catch (error) {
      console.error("Error navigating to surah:", error);
    }
  };

  // Safe key extractor
  const keyExtractor = (item: Ayah, index: number) => {
    if (!item) return `empty-${index}`;
    const ayahNumber = item.number?.insurah || item.number?.inquran || index;
    const surahNumber = item.juz || 1;
    return `${surahNumber}-${ayahNumber}-${index}`;
  };

  // Safe render item
  const renderItem = ({ item, index }: { item: Ayah; index: number }) => {
    if (!item || !item.number) {
      console.warn("Invalid ayah item at index:", index);
      return null;
    }

    const surahNumber = item.juz || 1;
    const surahName = `Surah ${surahNumber}`;

    return (
      <AyahCard ayah={item} surahNumber={surahNumber} surahName={surahName} />
    );
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText style={styles.title}>Pencarian</ThemedText>
        <ThemedText style={styles.subtitle}>
          Robiah Quran by Fajar Habib Zaelani
        </ThemedText>
      </ThemedView>

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSearch={handleSearch}
        placeholder="Masukkan kata kunci pencarian..."
      />

      {loading && (
        <ThemedView style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <ThemedText style={styles.loadingText}>Mencari...</ThemedText>
        </ThemedView>
      )}

      {!loading && hasSearched && searchResults.length === 0 && (
        <ThemedView style={styles.emptyContainer}>
          <ThemedText style={styles.emptyTitle}>Tidak ada hasil</ThemedText>
          <ThemedText style={styles.emptySubtitle}>
            Coba dengan kata kunci yang berbeda
          </ThemedText>
        </ThemedView>
      )}

      {!loading && searchResults.length > 0 && (
        <FlatList
          data={searchResults}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={false}
        />
      )}

      {!hasSearched && !loading && (
        <ThemedView style={styles.initialContainer}>
          <ThemedText style={styles.initialTitle}>Mulai Pencarian</ThemedText>
          <ThemedText style={styles.initialSubtitle}>
            Masukkan kata kunci untuk mencari ayat dalam Al-Quran
          </ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#666",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
  },
  initialContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  initialTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#666",
    marginBottom: 8,
  },
  initialSubtitle: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
  },
  listContainer: {
    padding: 16,
  },
});
