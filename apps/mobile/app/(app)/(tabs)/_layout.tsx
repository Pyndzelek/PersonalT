import { colors } from "@/src/theme";
import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";

export default function TabsLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="home">
        <Label>Trening</Label>
        <Icon
          selectedColor={colors.primary}
          sf={{ default: "dumbbell", selected: "dumbbell.fill" }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="library">
        <Label>Biblioteka</Label>
        <Icon
          selectedColor={colors.primary}
          sf={{ default: "book", selected: "book.fill" }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="settings">
        <Label>Profil</Label>
        <Icon
          selectedColor={colors.primary}
          sf={{ default: "person", selected: "person.fill" }}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="api">
        <Label>Api</Label>
        <Icon
          selectedColor={colors.primary}
          sf={{ default: "chandelier.fill", selected: "dumbbell.fill" }}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
