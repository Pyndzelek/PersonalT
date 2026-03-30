import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import theme from "@/src/theme";
import LibraryExerciseCard from "./library-exercise-card";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.65;

export default function ExercisesListGrouppedByMuscules() {
  return (
    <View style={styles.libraryFeed}>
      {mockLibrary.map((section, index) => (
        <View key={index} style={styles.sectionContainer}>
          <RowHeader title={section.muscleGroup} />

          {/* Horizontal Carousel */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_WIDTH}
            decelerationRate="fast"
            contentContainerStyle={styles.carouselContent}
          >
            {section.exercises.map((exercise) => (
              <LibraryExerciseCard exercise={exercise} cardWidth={CARD_WIDTH} />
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
  exerciseCard: {
    width: CARD_WIDTH,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.rounded.apple,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    overflow: "hidden",
    ...theme.shadows.card,
  },

  /* --- CARD MEDIA HEADER --- */
  cardMediaArea: {
    height: 90,
    backgroundColor: theme.colors.surfaceHighlight,
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.cardBorder,
  },

  /* --- CARD BODY --- */
  cardBody: {
    padding: theme.spacing.md,
    height: 100,
  },
  exerciseTitle: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.md,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  exerciseDescription: {
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.sm,
    color: theme.colors.textSecondary,
    lineHeight: 18,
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
