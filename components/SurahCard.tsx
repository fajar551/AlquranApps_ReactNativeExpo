import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Surah } from "../types/quran";
import { ThemedText } from "./ThemedText";
import { ThemedView } from "./ThemedView";

interface SurahCardProps {
  surah: Surah;
  onPress: (surah: Surah) => void;
}

export function SurahCard({ surah, onPress }: SurahCardProps) {
  if (!surah) {
    console.warn("Invalid surah data in SurahCard");
    return null;
  }

  // Mapping sesuai struktur data API
  const nameLatin = surah.name?.transliteration?.id || "";
  const nameArabic = surah.name?.short || "";
  const translation = surah.name?.translation?.id || "";
  const ayahCount = surah.numberOfVerses || surah.number_of_ayah || 0;
  const revelation = surah.revelation?.id || surah.revelation || "";

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(surah)}
      activeOpacity={0.7}
    >
      <ThemedView style={styles.card}>
        <View style={styles.numberContainer}>
          <ThemedText style={styles.number}>{surah.number || ""}</ThemedText>
        </View>

        <View style={styles.content}>
          <View style={styles.nameContainer}>
            <ThemedText style={styles.nameLatin}>{nameLatin}</ThemedText>
            <ThemedText style={styles.nameArabic}>{nameArabic}</ThemedText>
          </View>

          <View style={styles.infoContainer}>
            <ThemedText style={styles.translation}>{translation}</ThemedText>
            <ThemedText style={styles.ayahCount}>
              {ayahCount} ayat • {revelation}
            </ThemedText>
          </View>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  card: {
    flexDirection: "row",
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  numberContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  number: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
  },
  nameContainer: {
    marginBottom: 4,
  },
  nameLatin: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 2,
  },
  nameArabic: {
    fontSize: 16,
    color: "#666",
  },
  infoContainer: {
    marginTop: 4,
  },
  translation: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
  },
  ayahCount: {
    fontSize: 12,
    color: "#999",
  },
});
