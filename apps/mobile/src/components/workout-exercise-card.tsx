import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import theme from "@/src/theme";
import { Card } from "./card";
import { Link } from "expo-router";

export default function WorkoutExerciseList({
  exercises,
}: {
  exercises: WorkoutExercise[];
}) {
  return (
    <View style={{ gap: theme.spacing.md }}>
      {exercises.map((exercise) => (
        <WorkoutExerciseCard key={exercise.exerciseId} exercise={exercise} />
      ))}
    </View>
  );
}

export type WorkoutExercise = {
  title: string;
  exerciseId: string;
  orderIndex: number;
  sets: number;
  reps: string;
  weight: string | null;
  tempo: string | null;
  restSeconds: number | null;
  rir: number | null;
  notes: string | null;
};

interface Props {
  exercise: WorkoutExercise;
}

export function WorkoutExerciseCard({ exercise }: Props) {
  return (
    <Card style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.orderBadge}>
          <Text style={styles.orderText}>{exercise.orderIndex}</Text>
        </View>
        {/*  Title  */}
        <Text style={styles.exerciseTitle}>{exercise.title}</Text>

        <Link href={"/home/exercise-sheet"}>
          <Ionicons
            name="information-circle-outline"
            size={24}
            color={theme.colors.textTertiary}
          />
        </Link>
      </View>

      <WorkoutParameters
        sets={exercise.sets}
        reps={exercise.reps}
        weight={exercise.weight}
        tempo={exercise.tempo}
        restSeconds={exercise.restSeconds}
        rir={exercise.rir}
      />

      {/* note */}
      <ExerciseNotes notes={exercise.notes} />
    </Card>
  );
}

function ExerciseNotes({ notes }: { notes: string | undefined | null }) {
  if (!notes) return null;
  return (
    <View style={styles.notesContainer}>
      <MaterialCommunityIcons
        name="lightbulb-on-outline"
        size={18}
        color={theme.colors.primary}
      />
      <Text style={styles.notesText}>{notes}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.rounded.apple,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing.md,
  },
  orderBadge: {
    width: 28,
    height: 28,
    borderRadius: theme.rounded.pill,
    backgroundColor: theme.colors.surfaceHighlight,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  orderText: {
    fontFamily: theme.typography.family.data,
    fontSize: theme.typography.size.sm,
    color: theme.colors.textSecondary,
  },

  exerciseTitle: {
    fontFamily: theme.typography.family.ui, // Using display font for exercise names to feel premium
    fontSize: theme.typography.size.lg,
    color: theme.colors.textPrimary,
  },
  /* DEPTH TRICK 1: Inset dark box for primary stats */
  primaryStatsContainer: {
    flexDirection: "row",
    backgroundColor: theme.colors.background, // Darker than surface
    borderRadius: theme.rounded.lg,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    marginBottom: theme.spacing.sm,
  },
  primaryStatBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: theme.colors.cardBorder,
    marginVertical: theme.spacing.xs,
  },
  primaryStatValue: {
    fontFamily: theme.typography.family.data,
    fontSize: theme.typography.size.xl,
    color: theme.colors.textPrimary,
  },
  primaryStatLabel: {
    fontFamily: theme.typography.family.ui,
    fontSize: 10,
    color: theme.colors.textTertiary,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  /* DEPTH TRICK 2: Highlight chips for modifiers */
  modifiersGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  modifierChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: theme.colors.surfaceHighlight, // Lighter than surface
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: theme.rounded.sm,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  modifierText: {
    fontFamily: theme.typography.family.data,
    fontSize: theme.typography.size.sm,
    color: theme.colors.textSecondary,
  },
  /* DEPTH TRICK 3: Glowing/Tinted inset box for notes */
  notesContainer: {
    marginTop: theme.spacing.sm,
    backgroundColor: "rgba(237, 145, 53, 0.08)", // Primary color with very low opacity

    borderRadius: theme.rounded.xl,
    padding: theme.spacing.md,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.spacing.sm,

    borderColor: "rgba(237, 145, 53, 0.2)",
  },
  notesText: {
    flex: 1,
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.sm,
    color: theme.colors.textSecondary,
    lineHeight: 17,
  },
});

interface WorkoutGridProps {
  sets: number;
  reps: string;
  weight?: string | null;
  tempo?: string | null;
  restSeconds?: number | null;
  rir?: number | null;
}

export const WorkoutParameters: React.FC<WorkoutGridProps> = ({
  sets,
  reps,
  weight,
  tempo,
  restSeconds,
  rir,
}) => {
  const rawItems = [
    { label: "Serie", value: sets },
    { label: "Powt.", value: reps },
    { label: "Cięzar", value: weight ? weight + "kg" : null },
    { label: "Tempo", value: tempo },

    { label: "RIR", value: rir },
    { label: "Przerwa", value: restSeconds ? restSeconds + "s" : null },
  ];

  const activeItems = rawItems.filter(
    (item) => item.value !== null && item.value !== undefined,
  );

  const total = activeItems.length;

  const getCellWidth = (index: number, totalItems: number): string => {
    switch (totalItems) {
      case 2:
        return "50%";
      case 3:
      case 6:
        return "33.33%";
      case 4:
        return "25%"; // 4 items fit in a single row
      case 5:
        return index < 3 ? "33.33%" : "50%";
      default:
        return "100%";
    }
  };

  // Identifies cells resting on the far right edge
  const isRightColumn = (index: number, totalItems: number) => {
    if (totalItems === 2) return index === 1;
    if (totalItems === 3) return index === 2;
    if (totalItems === 4) return index === 3; // The 4th item is the end of the row
    if (totalItems === 5) return index === 2 || index === 4;
    if (totalItems === 6) return index === 2 || index === 5;
    return false;
  };

  // Identifies cells residing in the bottom row
  const isBottomRow = (index: number, totalItems: number) => {
    if (totalItems <= 4) return true; // Everything up to 4 items fits in one row
    return index >= 3; // For 5 and 6 props, index 3+ is the bottom row
  };

  if (total === 0) return null;

  return (
    <View style={styles2.gridContainer}>
      {activeItems.map((item, index) => {
        const noRightBorder = isRightColumn(index, total);
        const noBottomBorder = isBottomRow(index, total);

        return (
          <View
            key={item.label}
            style={[
              styles2.cell,
              { width: getCellWidth(index, total) as any },
              noRightBorder && { borderRightWidth: 0 },
              noBottomBorder && { borderBottomWidth: 0 },
            ]}
          >
            <Text style={styles2.label}>{item.label}</Text>
            <Text style={styles2.value}>{item.value}</Text>
          </View>
        );
      })}
    </View>
  );
};

const styles2 = StyleSheet.create({
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",

    // Note: If you want a fully enclosed box around the table,
    // change the above two lines to just `borderWidth: 1`

    borderRadius: theme.rounded.xl,
    backgroundColor: theme.colors.surfaceHighlight,
  },
  cell: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.colors.cardBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: theme.typography.size.xs,
    fontFamily: theme.typography.family.ui,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
    textTransform: "uppercase",
  },
  value: {
    fontSize: theme.typography.size.md,
    fontFamily: theme.typography.family.data,
    color: theme.colors.textPrimary,
  },
});
