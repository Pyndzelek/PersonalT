import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/src/theme";
import { getMuscleLabel } from "../lib/polish-language";
import { Card } from "./card";
import { useLocalSearchParams } from "expo-router";
import { useExerciseFromPlan } from "../api/hooks/useWorkoutPlan";

export default function ExerciseDetails({
  isDisplayedinModal = false,
}: {
  isDisplayedinModal?: boolean;
}) {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: exerciseDetails } = useExerciseFromPlan(id);

  if (!exerciseDetails) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: theme.spacing.md,
        }}
      >
        <Text style={{ color: "red", textAlign: "center" }}>
          Nie można znaleźć szczegółów tego ćwiczenia.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      automaticallyAdjustContentInsets={true}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      style={!isDisplayedinModal && styles.containerStack}
    >
      <VideoPlayer videoUrl={exerciseDetails.videoUrl} />

      <ExerciseHeader
        title={exerciseDetails.title}
        primaryMuscleGroup={exerciseDetails.primaryMuscleGroup as string}
      />

      <ExerciseDescription description={exerciseDetails.description} />

      <ExerciseInstructions instructions={exerciseDetails.instructions} />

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

function VideoPlayer({ videoUrl }: { videoUrl: string | null }) {
  return (
    <View style={styles.mediaContainer}>
      {videoUrl ? (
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
  );
}

function ExerciseHeader({
  title,
  primaryMuscleGroup,
}: {
  title: string;
  primaryMuscleGroup: string;
}) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.tag}>
        <Text style={styles.tagText}>{getMuscleLabel(primaryMuscleGroup)}</Text>
      </View>
    </View>
  );
}

function ExerciseDescription({ description }: { description: string | null }) {
  if (!description) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Opis</Text>
      <Text style={styles.bodyText}>{description}</Text>
    </View>
  );
}

function ExerciseInstructions({
  instructions,
}: {
  instructions: string | null;
}) {
  if (!instructions) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Instrukcja</Text>
      <Card style={styles.instructionCard}>
        <Text style={styles.instructionText}>{instructions}</Text>
      </Card>
    </View>
  );
}
