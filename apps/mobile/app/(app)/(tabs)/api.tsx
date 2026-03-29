import { useExercise } from "@/src/api/hooks/useExercise";
import { Text, ActivityIndicator, View } from "react-native";

export default function ExerciseDetail() {
  const {
    data: exercise,
    isLoading,
    error,
  } = useExercise("48695c60-3648-4730-986e-85516f4c1bde");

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

  if (!exercise) {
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
    <View
      style={{
        alignContent: "center",
        justifyContent: "center",
        flex: 1,
        alignItems: "center",
      }}
    >
      {/* TS knows exercise has .title and .instructions */}
      <Text style={{ fontWeight: "bold" }}>
        {JSON.stringify(exercise, null, 2)}
      </Text>
    </View>
  );
}
