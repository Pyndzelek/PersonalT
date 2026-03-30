import { ScrollView, Text, View, StyleSheet } from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

import theme from "@/src/theme";
import WorkoutExerciseList from "@/src/components/workout-exercise-card";
import { Divider } from "@/src/components/divider";
import { useActiveWorkoutPlan } from "@/src/api/hooks/useWorkoutPlan";
import { Stack, useLocalSearchParams } from "expo-router";
import { ActivityIndicator } from "react-native";
import { getExercisesLabel, getSetsLabel } from "../lib/polish-language";

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: workoutPlan, isLoading } = useActiveWorkoutPlan();
  const workout = workoutPlan?.workouts.find((w) => w.id === id);

  if (isLoading) {
    return <ActivityIndicator size="large" color="#3b82f6" />;
  }

  if (!workout) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "red" }}>Nie znaleziono treningu.</Text>
      </View>
    );
  }

  const exercisesCount = workout.workoutExercises.length;
  const setsCount = workout.workoutExercises.reduce(
    (sum, exercise) => sum + exercise.sets,
    0,
  );

  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: workout.title,
        }}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        contentInsetAdjustmentBehavior="automatic"
        style={styles.container}
      >
        <WorkoutDetailsHeader
          exercises={getExercisesLabel(exercisesCount)}
          sets={getSetsLabel(setsCount)}
          description={workout.description || "Brak opisu treningu."}
        />

        <Divider label="Trening" />

        <WorkoutExerciseList exercises={workout.workoutExercises} />
      </ScrollView>
    </>
  );
}

function WorkoutDetailsHeader({
  exercises,
  sets,
  description,
}: {
  exercises: string;
  sets: string;
  description: string;
}) {
  return (
    <View style={styles.heroSection}>
      <View style={styles.heroStatsContainer}>
        <View style={styles.heroStatItem}>
          <FontAwesome5
            name="dumbbell"
            size={14}
            color={theme.colors.secondary}
          />
          <Text style={styles.heroStatText}>{exercises}</Text>
        </View>
        <View style={styles.heroStatDivider} />
        <View style={styles.heroStatItem}>
          <Ionicons name="layers" size={16} color={theme.colors.secondary} />
          <Text style={styles.heroStatText}>{sets}</Text>
        </View>
      </View>

      <View style={styles.heroDescriptionBox}>
        <Text style={styles.heroDescriptionText}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.md,
    paddingTop: 0,
  },
  heroSection: {
    gap: theme.spacing.md,
  },
  heroTitleContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: theme.spacing.sm,
  },
  heroTitle: {
    fontFamily: theme.typography.family.display,
    fontSize: 52,
    color: theme.colors.textPrimary,
    textTransform: "uppercase",
    letterSpacing: -1.5,
  },
  heroDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: theme.colors.primary,

    ...theme.shadows.accentGlow,
  },
  heroStatsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  },
  heroStatItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.xs,
  },
  heroStatText: {
    fontFamily: theme.typography.family.data,
    fontSize: theme.typography.size.sm,
    color: theme.colors.secondary,
    letterSpacing: 1,
  },
  heroStatDivider: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.cardBorder,
  },
  heroDescriptionBox: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.rounded.lg,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
  heroDescriptionText: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.sm,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
  exerciseList: {
    gap: theme.spacing.lg,
  },
  bottomTabBarGlass: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
    backgroundColor: theme.colors.glassTabBar,
    borderTopWidth: 1,
    borderTopColor: theme.colors.cardBorder,
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.rounded.pill,
    paddingVertical: theme.spacing.md,
    alignItems: "center",
    justifyContent: "center",
    ...theme.shadows.accentGlow,
  },
  primaryButtonText: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.lg,
    color: theme.colors.background,
    fontWeight: "700",
  },
});
