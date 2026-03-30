import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import theme, { colors, rounded, shadows, spacing } from "../theme";
import type { ClientWorkout } from "@repo/db/validation";
import { useRouter } from "expo-router";

interface WorkoutSummaryCardProps {
  day: number;
  workout: ClientWorkout;
}

export default function WorkoutOfTheDayCard({
  day,
  workout: { id, title, description, workoutExercises },
}: WorkoutSummaryCardProps) {
  const seriesCount = workoutExercises.reduce(
    (sum, exercise) => sum + exercise.sets,
    0,
  );
  const router = useRouter();

  const estimatedTime = Math.ceil(seriesCount * 1.5);

  const handlePress = () => {
    router.push({
      pathname: `/home/workout-preview`,
      params: { id: id },
    });
  };

  return (
    <View style={{ ...shadows.accentGlow }}>
      <LinearGradient
        colors={["#2A1D0D", "#241708", "#170e03"]}
        start={{ x: 1, y: 0.2 }}
        end={{ x: 0.3, y: 0.7 }}
        style={styles.cardContainer}
      >
        <View style={styles.tagRow}>
          <View style={styles.dot} />
          <Text style={styles.tagText}>DZIEŃ {day}</Text>
        </View>

        {/*  HEADER   */}
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {description}
        </Text>

        {/* DATA  */}
        <View style={styles.dataContainer}>
          <View style={styles.dataColumn}>
            <Text style={styles.dataValue}>{workoutExercises.length}</Text>
            <Text style={styles.dataLabel}>ĆWICZENIA</Text>
          </View>

          <View style={styles.verticalDivider} />

          <View style={styles.dataColumn}>
            <Text style={styles.dataValue}>{seriesCount}</Text>
            <Text style={styles.dataLabel}>SERII</Text>
          </View>

          <View style={styles.verticalDivider} />

          <View style={styles.dataColumn}>
            <Text style={styles.dataValue}>{estimatedTime}'</Text>
            <Text style={styles.dataLabel}>EST.</Text>
          </View>
        </View>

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
              color={colors.textPrimary}
              style={{ marginRight: 6 }}
            />
            <Text style={styles.startButtonText}>Start</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.previewButton,
              pressed && { backgroundColor: theme.colors.surfaceHighlight },
            ]}
            onPress={handlePress}
          >
            <MaterialIcons
              name="insights"
              size={24}
              color={theme.colors.textSecondary}
            />
            <Text style={styles.previewButtonText}>Podgląd</Text>
          </Pressable>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: "100%",
    borderRadius: theme.rounded.apple,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: "rgba(237, 145, 53, 0.15)",
  },

  // TAG STYLES
  tagRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.sm,
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: rounded.sm,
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
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.md,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },

  // DATA ROW STYLES
  dataContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  dataColumn: {
    flex: 1,
    alignItems: "flex-start",
  },
  dataValue: {
    fontFamily: theme.typography.family.data, // Applies Inter ExtraBold
    fontSize: theme.typography.size.xl,
    color: theme.colors.textPrimary,
    marginBottom: spacing.xs,
    fontVariant: ["tabular-nums"], // Crucial for non-jumping numbers
  },
  dataLabel: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.xs,
    letterSpacing: 1.2,
    color: "rgba(255, 255, 255, 0.3)",
  },
  verticalDivider: {
    width: 1,
    height: 36,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    marginHorizontal: spacing.md,
  },

  // ACTION ROW STYLES
  actionRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
  startButton: {
    flex: 1.2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.rounded.xl,
    height: 50,
  },
  startButtonText: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.lg,
    color: colors.textPrimary,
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
    height: 50,
  },
  previewButtonText: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.lg,
    color: theme.colors.textSecondary,
    marginLeft: 6,
  },
});
