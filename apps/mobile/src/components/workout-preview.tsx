import WorkoutExerciseList from "@/src/components/workout-exercise-card";
import { useActiveWorkoutPlan } from "@/src/api/hooks/useWorkoutPlan";
import { ActivityIndicator, ScrollView, View } from "react-native";
import { Text } from "react-native";
import theme from "@/src/theme";
import { useLocalSearchParams } from "expo-router";

export default function WorkoutPreviewSheet() {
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

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="automatic"
      style={{ padding: theme.spacing.md }}
    >
      <WorkoutExerciseList exercises={workout.workoutExercises} />
    </ScrollView>
  );
}
