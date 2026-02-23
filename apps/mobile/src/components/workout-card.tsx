import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import theme from "../theme";

export default function WorkoutSummaryCard() {
  return (
    // Replaced standard View with LinearGradient for the premium background
    <LinearGradient
      // A subtle fade from a dark, warm gold/brown into pure OLED black
      colors={["#2A1D0D", "#121212", "#050505"]}
      start={{ x: 0.7, y: 0.3 }}
      end={{ x: 0.3, y: 1 }}
      style={styles.cardContainer}
    >
      {/* 1. TAG ROW */}
      <View style={styles.tagRow}>
        <View style={styles.dot} />
        <Text style={styles.tagText}>DAY 2 · LEGS DAY</Text>
      </View>

      {/* 2. HEADER SECTION (Using the new Display Serif Font) */}
      <Text style={styles.title}>Legs</Text>
      <Text style={styles.subtitle}>4 exercises — estimated 45 min</Text>

      {/* 3. DATA ROW */}
      <View style={styles.dataContainer}>
        <View style={styles.dataColumn}>
          <Text style={styles.dataValue}>4</Text>
          <Text style={styles.dataLabel}>EXERCISES</Text>
        </View>

        <View style={styles.verticalDivider} />

        <View style={styles.dataColumn}>
          <Text style={styles.dataValue}>9</Text>
          <Text style={styles.dataLabel}>SETS</Text>
        </View>

        <View style={styles.verticalDivider} />

        <View style={styles.dataColumn}>
          <Text style={styles.dataValue}>45'</Text>
          <Text style={styles.dataLabel}>EST.</Text>
        </View>
      </View>

      {/* 4. ACTION ROW */}
      <View style={styles.actionRow}>
        <Pressable
          style={({ pressed }) => [
            styles.startButton,
            pressed && { opacity: 0.8 },
          ]}
        >
          <Ionicons
            name="play"
            size={20}
            color="#000000"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.startButtonText}>Start</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.previewButton,
            pressed && { backgroundColor: theme.colors.surfaceHighlight },
          ]}
        >
          <Ionicons
            name="time-outline"
            size={20}
            color="#999999"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.previewButtonText}>Preview</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: "100%",
    borderRadius: theme.rounded.xl,
    padding: 28,
    borderWidth: 1,
    borderColor: "rgba(237, 145, 53, 0.15)",
  },

  // TAG STYLES
  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.primary,
  },
  tagText: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.xs,
    letterSpacing: 1.5,
    color: theme.colors.tertiary,
  },

  // HEADER STYLES
  title: {
    fontFamily: theme.typography.family.display, // Applies Playfair Display
    fontSize: theme.typography.size.giant,
    color: theme.colors.textPrimary,
    letterSpacing: -1,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.md,
    color: "rgba(255, 255, 255, 0.4)",
    marginBottom: 32,
  },

  // DATA ROW STYLES
  dataContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,
  },
  dataColumn: {
    flex: 1,
    alignItems: "flex-start",
  },
  dataValue: {
    fontFamily: theme.typography.family.data, // Applies Inter ExtraBold
    fontSize: 28,
    color: theme.colors.textPrimary,
    marginBottom: 4,
    fontVariant: ["tabular-nums"], // Crucial for non-jumping numbers
  },
  dataLabel: {
    fontFamily: theme.typography.family.ui,
    fontSize: 11,
    letterSpacing: 1.2,
    color: "rgba(255, 255, 255, 0.3)",
  },
  verticalDivider: {
    width: 1,
    height: 36,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    marginHorizontal: 16,
  },

  // ACTION ROW STYLES
  actionRow: {
    flexDirection: "row",
    gap: 12,
  },
  startButton: {
    flex: 1.2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.rounded.xl,
    height: 60,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  startButtonText: {
    fontFamily: theme.typography.family.ui,
    fontSize: 18,
    color: "#000000",
  },
  previewButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: theme.rounded.xl,
    height: 60,
  },
  previewButtonText: {
    fontFamily: theme.typography.family.ui,
    fontSize: 16,
    color: "#999999",
  },
});
