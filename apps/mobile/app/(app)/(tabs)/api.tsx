import {
  useExerciseLibrary,
  useGroupedExercises,
} from "@/src/api/hooks/useExercise";
import {
  useActiveWorkoutPlan,
  useWorkoutPlanById,
} from "@/src/api/hooks/useWorkoutPlan";
import { Button } from "@/src/components/button";
import { Text, ActivityIndicator, View, ScrollView } from "react-native";

export default function ExerciseDetail() {
  const {
    data: workoutPlan,
    isLoading,
    error,
    refetch,
  } = useGroupedExercises();

  if (isLoading) {
    return (
      <View
        style={{
          alignContent: "center",
          justifyContent: "center",
          flex: 1,
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }
  if (error) {
    return (
      <View
        style={{
          alignContent: "center",
          justifyContent: "center",
          flex: 1,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "red" }}>Error: {error.message}</Text>
      </View>
    );
  }

  if (!workoutPlan) {
    return (
      <View
        style={{
          alignContent: "center",
          justifyContent: "center",
          flex: 1,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "red" }}>No data available</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, padding: 16, marginVertical: 50 }}>
      <View
        style={{
          alignContent: "center",
          justifyContent: "center",
          flex: 1,
          alignItems: "center",
        }}
      >
        <Text style={{ fontWeight: "bold", fontSize: 12 }}>
          {JSON.stringify(workoutPlan, null, 2)}
        </Text>
        <Button label="Retry" onPress={() => refetch()} />
      </View>
    </ScrollView>
  );
}
