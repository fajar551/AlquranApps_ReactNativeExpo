import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, TouchableOpacity, View } from "react-native";
import { AudioService } from "../services/audioService";
import { BookmarkService } from "../services/bookmarkService";
import { Ayah } from "../types/quran";
import { ThemedText } from "./ThemedText";
import { ThemedView } from "./ThemedView";

interface AyahCardProps {
  ayah: Ayah;
  surahNumber: number;
  surahName: string;
}

export function AyahCard({ ayah, surahNumber, surahName }: AyahCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (ayah?.number?.insurah) {
      checkBookmarkStatus();
      checkAudioStatus();
    }
  }, [ayah?.number?.insurah]);

  const checkBookmarkStatus = async () => {
    try {
      if (!ayah?.number?.insurah) return;
      const bookmarked = await BookmarkService.isBookmarked(
        surahNumber,
        ayah.number.insurah
      );
      setIsBookmarked(bookmarked);
    } catch (error) {
      console.error("Error checking bookmark status:", error);
    }
  };

  const checkAudioStatus = () => {
    try {
      if (!ayah?.number?.insurah) return;
      const status = AudioService.getPlaybackStatus();
      setIsPlaying(
        status.isPlaying &&
          status.currentAyah?.surahNumber === surahNumber &&
          status.currentAyah?.ayahNumber === ayah.number.insurah
      );
    } catch (error) {
      console.error("Error checking audio status:", error);
    }
  };

  const handleBookmark = async () => {
    try {
      if (!ayah?.number?.insurah) return;

      if (isBookmarked) {
        const bookmark = await BookmarkService.getBookmark(
          surahNumber,
          ayah.number.insurah
        );
        if (bookmark) {
          await BookmarkService.removeBookmark(bookmark.id);
          setIsBookmarked(false);
        }
      } else {
        await BookmarkService.addBookmark({
          surahNumber,
          ayahNumber: ayah.number.insurah,
          surahName,
          ayahText: ayah.text?.arab || "",
        });
        setIsBookmarked(true);
      }
    } catch (error) {
      console.error("Error managing bookmark:", error);
      Alert.alert("Error", "Gagal mengelola bookmark");
    }
  };

  const handleAudio = async () => {
    try {
      if (!ayah?.number?.insurah) return;

      if (isPlaying) {
        await AudioService.pauseAudio();
        setIsPlaying(false);
      } else {
        await AudioService.playAyah(surahNumber, ayah.number.insurah);
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Error handling audio:", error);
      Alert.alert("Error", "Gagal memutar audio");
    }
  };

  // Jika data ayah tidak valid, return null
  if (!ayah || !ayah.number || !ayah.text) {
    console.warn("Invalid ayah data in AyahCard");
    return null;
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.ayahNumber}>
          <ThemedText style={styles.numberText}>
            {ayah.number?.inSurah ?? ayah.number?.inquran ?? "?"}
          </ThemedText>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleBookmark}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isBookmarked ? "bookmark" : "bookmark-outline"}
              size={20}
              color={isBookmarked ? "#4CAF50" : "#666"}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleAudio}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isPlaying ? "pause" : "play"}
              size={20}
              color={isPlaying ? "#4CAF50" : "#666"}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.content}>
        <ThemedText style={styles.arabicText}>
          {ayah.text.arab || "Teks tidak tersedia"}
        </ThemedText>

        <View style={styles.translationContainer}>
          <ThemedText style={styles.translationText}>
            {ayah.translation?.id || "Terjemahan tidak tersedia"}
          </ThemedText>
        </View>

        {ayah.text.transliteration?.en && (
          <View style={styles.transliterationContainer}>
            <ThemedText style={styles.transliterationText}>
              {ayah.text.transliteration.en}
            </ThemedText>
          </View>
        )}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  ayahNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
  },
  numberText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    padding: 8,
  },
  content: {
    gap: 12,
  },
  arabicText: {
    fontSize: 20,
    lineHeight: 40,
    textAlign: "right",
    fontFamily: "System",
    fontWeight: "500",
  },
  translationContainer: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  translationText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
  },
  transliterationContainer: {
    paddingTop: 8,
  },
  transliterationText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#666",
    fontStyle: "italic",
  },
});
