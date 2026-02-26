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
    </Stack>
  );
}
