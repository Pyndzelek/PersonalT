import theme from "@/src/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import type { ClientExerciseDetails } from "@repo/db/validation";
import { useRouter } from "expo-router";

import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function LibraryExerciseCard({
  variant = "carousel",
  exercise: { id, title, description, videoUrl },
  cardWidth,
}: {
  variant?: "searchResults" | "carousel";
  exercise: ClientExerciseDetails;
  cardWidth: number;
}) {
  const router = useRouter();
  console.log("Rendering card for exercise:", { title, cardWidth });

  const handlePress = () => {
    router.push(`/library/exercise/${id}`);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      style={[
        variant === "searchResults"
          ? styles.exerciseCardSearchResults
          : styles.exerciseCardCarousel,
        { width: cardWidth },
      ]}
    >
      {/* Visual Media/Placeholder Header */}
      {variant === "carousel" && (
        <View style={styles.cardMediaArea}>
          {!videoUrl && (
            <MaterialCommunityIcons
              name="dumbbell"
              size={32}
              color={theme.colors.cardBorder}
            />
          )}
        </View>
      )}

      {/* Card Content Body */}
      <View
        style={[styles.cardBody, variant === "carousel" && { height: 100 }]}
      >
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
  );
}

const styles = StyleSheet.create({
  /* --- HORIZONTAL CAROUSEL --- */
  exerciseCardCarousel: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.rounded.apple,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    overflow: "hidden",
    ...theme.shadows.card,
  },
  exerciseCardSearchResults: {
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
