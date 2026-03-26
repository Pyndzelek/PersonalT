import theme from "@/src/theme";
import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerTitle: "Biblioteka ćwiczeń",
          headerLargeTitle: true,
          headerTintColor: theme.colors.textPrimary,
        }}
      />

      <Stack.Screen
        name="exercise/[id]"
        options={{
          headerTitle: "Szczegóły ćwiczenia",
          headerBackButtonDisplayMode: "minimal", // Only show the chevron, no text
          headerLargeTitleEnabled: false,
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
    </Stack>
  );
}
