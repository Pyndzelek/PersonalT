import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import theme from "@/src/theme";
import SearchBar from "./search-bar";
import ExercisesListGrouppedByMuscules from "./exercises-list-grouped";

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
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <ExercisesListGrouppedByMuscules />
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
});
