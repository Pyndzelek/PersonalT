import { useSearchExercises } from "@/src/api/hooks/useExercise";
import { View, Text, ActivityIndicator } from "react-native";
import LibraryExerciseCard from "./library-exercise-card";
import theme from "@/src/theme";

export function SearchResultsList({ searchQuery }: { searchQuery: string }) {
  const { data: results, isLoading } = useSearchExercises(searchQuery);

  if (isLoading) {
    return <ActivityIndicator style={{ marginTop: 24 }} />;
  }

  if (!results || results.length === 0) {
    return (
      <View style={{ marginTop: theme.spacing.lg, alignItems: "center" }}>
        <Text style={{ color: "gray" }}>
          Nie znaleziono ćwiczeń dla "{searchQuery}"
        </Text>
      </View>
    );
  }

  return (
    <View
      style={{
        marginTop: theme.spacing.md,
        gap: theme.spacing.md,
        paddingHorizontal: theme.spacing.md,
      }}
    >
      {results.map((exercise) => (
        <LibraryExerciseCard
          variant="searchResults"
          key={exercise.id}
          exercise={exercise}
          cardWidth={"100%" as any}
        />
      ))}
    </View>
  );
}
