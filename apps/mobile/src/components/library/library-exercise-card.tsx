import theme from "@/src/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import type { ClientExerciseDetails } from "@repo/db/validation";
import { Link } from "expo-router";
import React from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function LibraryExerciseCard({
  exercise: { id, title, description, videoUrl },
  cardWidth,
}: {
  exercise: ClientExerciseDetails;
  cardWidth: number;
}) {
  return (
    <Link key={id} href={`/library/exercise/${id}`} asChild>
      <TouchableOpacity
        key={id}
        activeOpacity={0.8}
        style={[styles.exerciseCard, { width: cardWidth }]}
      >
        {/* Visual Media/Placeholder Header */}
        <View style={styles.cardMediaArea}>
          {!videoUrl && (
            <MaterialCommunityIcons
              name="dumbbell"
              size={32}
              color={theme.colors.cardBorder}
            />
          )}
        </View>

        {/* Card Content Body */}
        <View style={styles.cardBody}>
          <Text style={styles.exerciseTitle} numberOfLines={2}>
            {title}
          </Text>

          {description ? (
            <Text style={styles.exerciseDescription} numberOfLines={2}>
              {description}
            </Text>
          ) : null}
        </View>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  /* --- HORIZONTAL CAROUSEL --- */
  carouselContent: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.md,
  },
  exerciseCard: {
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
