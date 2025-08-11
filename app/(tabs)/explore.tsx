import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { BookmarkService } from "@/services/bookmarkService";
import { Bookmark } from "@/types/quran";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

export default function BookmarkScreen() {
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    try {
      setLoading(true);
      const data = await BookmarkService.getBookmarks();
      console.log("Bookmarks loaded:", data); // Debug log
      setBookmarks((data || []).sort((a, b) => b.timestamp - a.timestamp));
    } catch (error) {
      console.error("Error loading bookmarks:", error);
      Alert.alert("Error", "Gagal memuat bookmark");
      setBookmarks([]);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBookmarks();
    setRefreshing(false);
  };

  const handleBookmarkPress = (bookmark: Bookmark) => {
    try {
      if (bookmark && bookmark.surahNumber) {
        router.push(`/surah/${bookmark.surahNumber}`);
      }
    } catch (error) {
      console.error("Error navigating to bookmark:", error);
    }
  };

  const handleRemoveBookmark = async (bookmark: Bookmark) => {
    try {
      if (bookmark && bookmark.id) {
        await BookmarkService.removeBookmark(bookmark.id);
        await loadBookmarks();
      }
    } catch (error) {
      console.error("Error removing bookmark:", error);
      Alert.alert("Error", "Gagal menghapus bookmark");
    }
  };

  const formatDate = (timestamp: number) => {
    try {
      const date = new Date(timestamp);
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      console.error("Error formatting date:", error);
      return "Unknown date";
    }
  };

  // Safe key extractor
  const keyExtractor = (item: Bookmark, index: number) => {
    if (!item || !item.id) return `empty-bookmark-${index}`;
    return item.id;
  };

  // Safe render item
  const renderItem = ({ item, index }: { item: Bookmark; index: number }) => {
    if (!item || !item.id) {
      console.warn("Invalid bookmark item at index:", index);
      return null;
    }

    return (
      <TouchableOpacity
        style={styles.bookmarkCard}
        onPress={() => handleBookmarkPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.bookmarkContent}>
          <View style={styles.bookmarkHeader}>
            <ThemedText style={styles.surahName}>
              {item.surahName || "Unknown Surah"}
            </ThemedText>
            <ThemedText style={styles.ayahNumber}>
              Ayat {item.ayahNumber || "?"}
            </ThemedText>
          </View>

          <ThemedText style={styles.ayahText} numberOfLines={2}>
            {item.ayahText || "No text available"}
          </ThemedText>

          <ThemedText style={styles.timestamp}>
            {formatDate(item.timestamp)}
          </ThemedText>
        </View>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveBookmark(item)}
          activeOpacity={0.7}
        >
          <Ionicons name="trash-outline" size={20} color="#ff4444" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <ThemedText style={styles.loadingText}>Memuat bookmark...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText style={styles.title}>Bookmark</ThemedText>
        <ThemedText style={styles.subtitle}>
          Robiah Quran by Fajar Habib Zaelani
        </ThemedText>
      </ThemedView>

      {bookmarks.length === 0 ? (
        <ThemedView style={styles.emptyContainer}>
          <Ionicons name="bookmark-outline" size={64} color="#ccc" />
          <ThemedText style={styles.emptyTitle}>Belum ada bookmark</ThemedText>
          <ThemedText style={styles.emptySubtitle}>
            Simpan ayat favorit Anda untuk dibaca nanti
          </ThemedText>
        </ThemedView>
      ) : (
        <FlatList
          data={bookmarks}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={false}
        />
      )}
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
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
  },
  listContainer: {
    padding: 16,
  },
  bookmarkCard: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  bookmarkContent: {
    flex: 1,
  },
  bookmarkHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  surahName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  ayahNumber: {
    fontSize: 14,
    color: "#4CAF50",
    fontWeight: "bold",
  },
  ayahText: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    marginBottom: 8,
    textAlign: "right",
  },
  timestamp: {
    fontSize: 12,
    color: "#999",
  },
  removeButton: {
    padding: 8,
    marginLeft: 12,
  },
});
