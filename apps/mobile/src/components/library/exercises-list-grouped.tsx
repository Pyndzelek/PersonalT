import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import theme from "@/src/theme";
import LibraryExerciseCard from "./library-exercise-card";
import { useGroupedExercises } from "@/src/api/hooks/useExercise";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.65;

export default function ExercisesListGrouppedByMuscules() {
  const { data: groupedLibrary, isLoading, error } = useGroupedExercises();

  if (isLoading) return <ActivityIndicator size="large" />;
  if (error) return <Text>Error loading library</Text>;
  if (!groupedLibrary) return null;
  return (
    <View style={styles.libraryFeed}>
      {groupedLibrary.map((group, index) => (
        <View key={index} style={styles.sectionContainer}>
          <RowHeader title={group.muscleGroup} />

          {/* Horizontal Carousel */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_WIDTH}
            decelerationRate="fast"
            contentContainerStyle={styles.carouselContent}
          >
            {group.exercises.map((exercise) => (
              <LibraryExerciseCard
                exercise={exercise}
                cardWidth={CARD_WIDTH}
                key={exercise.id}
              />
            ))}
          </ScrollView>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  /* --- Main --- */
  libraryFeed: {
    gap: theme.spacing.xl,
  },
  sectionContainer: {
    // vertical spacing
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontFamily: theme.typography.family.display,
    fontSize: theme.typography.size.xl,
    color: theme.colors.textPrimary,
    letterSpacing: -0.5,
  },
  seeAllText: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.sm,
    color: theme.colors.primary,
  },

  /* --- HORIZONTAL CAROUSEL --- */
  carouselContent: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.md,
  },
});

function RowHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <TouchableOpacity>
        <Text style={styles.seeAllText}>wszystkie</Text>
      </TouchableOpacity>
    </View>
  );
}
