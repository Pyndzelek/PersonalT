import theme from "@/src/theme";
import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false, headerLargeTitleEnabled: false }}
      />

      <Stack.Screen
        name="workouts/[id]"
        options={{
          headerTitle: "PULL",
          headerBackButtonDisplayMode: "minimal", // Only show the chevron, no text
          headerLargeTitleEnabled: true,
          headerTransparent: true,
          headerShown: true,
          headerLargeTitleStyle: {
            fontFamily: theme.typography.family.display,
            fontSize: theme.typography.size.giant,
            color: theme.colors.textPrimary,
          },
          headerTintColor: theme.colors.textPrimary,
        }}
      />

      <Stack.Screen
        name="exercise-sheet"
        options={{
          presentation: "formSheet",
          headerTitle: "Szczegóły ćwiczenia",
          headerTransparent: true,
          headerStyle: { backgroundColor: "transparent" },
          headerTitleStyle: {
            fontFamily: theme.typography.family.ui,
            fontSize: theme.typography.size.lg,
            color: theme.colors.textPrimary,
          },
          sheetGrabberVisible: true,
          sheetAllowedDetents: [0.7, 1],
          contentStyle: { backgroundColor: "transparent" },
        }}
      />

      <Stack.Screen
        name="workout-preview"
        options={{
          presentation: "formSheet",
          headerTitle: "Podgląd treningu",
          headerTransparent: true,
          headerStyle: { backgroundColor: "transparent" },
          headerTitleStyle: {
            fontFamily: theme.typography.family.ui,
            fontSize: theme.typography.size.lg,
            color: theme.colors.textPrimary,
          },
          sheetGrabberVisible: true,
          sheetAllowedDetents: [0.6, 1],
          contentStyle: { backgroundColor: "transparent" },
        }}
      />
    </Stack>
  );
}
