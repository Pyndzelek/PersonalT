import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import theme from "@/src/theme";
import SearchBar from "./search-bar";
import ExercisesListGrouppedByMuscules from "./exercises-list-grouped";
import { SearchResultsList } from "./searched-exercises-list";

export default function LibraryScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const isSearching = searchQuery.trim().length > 0;

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.scrollContent}
      style={styles.container}
    >
      {/* SEARCH BAR */}
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {isSearching ? (
        <SearchResultsList searchQuery={searchQuery} />
      ) : (
        <ExercisesListGrouppedByMuscules />
      )}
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
