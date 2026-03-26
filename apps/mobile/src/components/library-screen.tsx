import { Link } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Pressable,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import theme from "@/src/theme";

const mockLibrary = [
  {
    group: "Plecy",
    exercises: [
      {
        id: "ex-1",
        title: "Podciąganie na drążku",
        description: "Klasyczne ćwiczenie budujące szerokość pleców.",
        primary_muscle_group: "back",
        video_url: "https://example.com/video1",
      },
      {
        id: "ex-2",
        title: "Wiosłowanie sztangą",
        description: "Buduje grubość pleców. Pamiętaj o prostych plecach.",
        primary_muscle_group: "back",
        video_url: null,
      },
      {
        id: "ex-3",
        title: "Ściąganie drążka wyciągu",
        description: "Świetna alternatywa dla podciągania.",
        primary_muscle_group: "back",
        video_url: "https://example.com/video2",
      },
      {
        id: "ex-8",
        title: "Podciąganie na drążku",
        description: "Klasyczne ćwiczenie budujące szerokość pleców.",
        primary_muscle_group: "back",
        video_url: "https://example.com/video1",
      },
      {
        id: "ex-9",
        title: "Wiosłowanie sztangą",
        description: "Buduje grubość pleców. Pamiętaj o prostych plecach.",
        primary_muscle_group: "back",
        video_url: null,
      },
    ],
  },
  {
    group: "Klatka piersiowa",
    exercises: [
      {
        id: "ex-4",
        title: "Wyciskanie na ławce",
        description: "Król ćwiczeń na klatkę. Kontroluj fazę ekscentryczną.",
        primary_muscle_group: "chest",
        video_url: "https://example.com/video3",
      },
      {
        id: "ex-5",
        title: "Rozpiętki z hantlami",
        description: "Izolacja klatki, świetne rozciągnięcie mięśnia.",
        primary_muscle_group: "chest",
        video_url: null,
      },
    ],
  },
  {
    group: "Nogi",
    exercises: [
      {
        id: "ex-6",
        title: "Przysiad ze sztangą",
        description: "Angażuje całe ciało, skupia się na czworogłowych.",
        primary_muscle_group: "legs",
        video_url: "https://example.com/video4",
      },
      {
        id: "ex-7",
        title: "Martwy ciąg rumuński",
        description: "Skupienie na grupie kulszowo-goleniowej i pośladkach.",
        primary_muscle_group: "legs",
        video_url: "https://example.com/video5",
      },
    ],
  },
];

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.65;

export default function LibraryScreen() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.scrollContent}
      style={styles.container}
    >
      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <Ionicons
            name="search"
            size={20}
            color={theme.colors.textTertiary}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Szukaj ćwiczenia..."
            placeholderTextColor={theme.colors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            clearButtonMode="while-editing" // Native iOS clear button ('x')
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons
            name="options-outline"
            size={24}
            color={theme.colors.primary}
          />
        </TouchableOpacity>
      </View>

      {/* LIBRARY LIST BY MUSCLE GROUP */}
      <View style={styles.libraryFeed}>
        {mockLibrary.map((section, index) => (
          <View key={index} style={styles.sectionContainer}>
            {/* Section Header */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.group}</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>wszystkie</Text>
              </TouchableOpacity>
            </View>

            {/* Horizontal Carousel */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              snapToInterval={CARD_WIDTH}
              decelerationRate="fast"
              contentContainerStyle={styles.carouselContent}
            >
              {section.exercises.map((exercise) => (
                <Link
                  key={exercise.id}
                  href={`/library/exercise/${exercise.id}`}
                  asChild
                >
                  <TouchableOpacity
                    key={exercise.id}
                    activeOpacity={0.8}
                    style={styles.exerciseCard}
                  >
                    {/* Visual Media/Placeholder Header */}
                    <View style={styles.cardMediaArea}>
                      {!exercise.video_url && (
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
                        {exercise.title}
                      </Text>

                      {exercise.description ? (
                        <Text
                          style={styles.exerciseDescription}
                          numberOfLines={2}
                        >
                          {exercise.description}
                        </Text>
                      ) : null}
                    </View>
                  </TouchableOpacity>
                </Link>
              ))}
            </ScrollView>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xxl,
  },

  /* --- SEARCH BAR --- */
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing.md,
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surfaceHighlight,
    borderRadius: theme.rounded.apple,
    paddingHorizontal: theme.spacing.sm,
    height: 44,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontFamily: theme.typography.family.ui,
    fontSize: theme.typography.size.md,
    color: theme.colors.textPrimary,
    height: "100%",
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: theme.rounded.pill,
    backgroundColor: theme.colors.surfaceHighlight,
    justifyContent: "center",
    alignItems: "center",
  },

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
