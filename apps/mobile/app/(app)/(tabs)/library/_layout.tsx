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
    </Stack>
  );
}
