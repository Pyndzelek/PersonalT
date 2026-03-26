import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/src/theme";
import { getMuscleLabel } from "../lib/polish-language";
import { Card } from "./card";

const MOCK_EXERCISE = {
  id: "1",
  title: "Incline Dumbbell Press",
  description:
    "A foundational upper-body compound movement that primarily targets the upper pectoral muscles, while also heavily engaging the front deltoids and triceps.",
  instructions:
    "1. Sit on a bench set to a 30-45 degree incline.\n2. Hold a dumbbell in each hand resting on your thighs.\n3. Kick the weights up to shoulder height.\n4. Press the dumbbells straight up until your arms are fully extended.\n5. Slowly lower them under control to the starting position.",
  primaryMuscleGroup: "chest",
  videoUrl: "https://example.com/video.mp4",
};

export default function ExerciseDetails({
  isDisplayedinModal = false,
}: {
  isDisplayedinModal?: boolean;
}) {
  const exercise = MOCK_EXERCISE;

  return (
    <ScrollView
      automaticallyAdjustContentInsets={true}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      style={!isDisplayedinModal && styles.containerStack}
    >
      <View style={styles.mediaContainer}>
        {exercise.videoUrl ? (
          <View style={styles.videoPlaceholder}>
            <View style={[styles.playButton, theme.shadows.accentGlow]}>
              <Ionicons
                name="play"
                size={28}
                color={theme.colors.background}
                style={{ marginLeft: 4 }}
              />
            </View>
            <Text style={styles.videoText}>Watch Tutorial</Text>
          </View>
        ) : (
          <View style={styles.videoPlaceholder}>
            <Ionicons
              name="barbell-outline"
              size={48}
              color={theme.colors.textTertiary}
            />
          </View>
        )}
      </View>

      <View style={styles.header}>
        <Text style={styles.title}>{exercise.title}</Text>
        <View style={styles.tag}>
          <Text style={styles.tagText}>
            {getMuscleLabel(exercise.primaryMuscleGroup)}
          </Text>
        </View>
      </View>

      {exercise.description && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Opis</Text>
          <Text style={styles.bodyText}>{exercise.description}</Text>
        </View>
      )}

      {exercise.instructions && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instrukcja</Text>
          <Card style={styles.instructionCard}>
            <Text style={styles.instructionText}>{exercise.instructions}</Text>
          </Card>
        </View>
      )}

      {/* Spacer */}
      <View style={{ height: theme.spacing.xxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  containerStack: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
  },
  content: {
    paddingTop: theme.spacing.sm,
    padding: theme.spacing.md,
    gap: theme.spacing.lg,
  },
  mediaContainer: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: theme.colors.background,
    borderRadius: theme.rounded.xl,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  videoPlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.surfaceHighlight,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: theme.rounded.pill,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  videoText: {
    fontFamily: theme.typography.family.data,
    color: theme.colors.textSecondary,
    fontSize: theme.typography.size.sm,
  },
  header: {
    gap: theme.spacing.sm,
    alignItems: "flex-start",
  },
  title: {
    fontFamily: theme.typography.family.display,
    fontSize: theme.typography.size.xl,
    color: theme.colors.textPrimary,
  },
  tag: {
    backgroundColor: theme.colors.glassSubtle,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.rounded.pill,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  tagText: {
    fontFamily: theme.typography.family.data,
    fontSize: theme.typography.size.xs,
    color: theme.colors.secondary,
    letterSpacing: 0.5,
  },
  section: {
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    fontFamily: theme.typography.family.data,
    fontSize: theme.typography.size.md,
    color: theme.colors.textPrimary,
  },
  bodyText: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.md,
    color: theme.colors.textSecondary,
    lineHeight: 24,
  },
  instructionCard: {
    backgroundColor: theme.colors.surfaceHighlight,
  },
  instructionText: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.sm,
    color: theme.colors.textSecondary,
    lineHeight: 22,
  },
});
