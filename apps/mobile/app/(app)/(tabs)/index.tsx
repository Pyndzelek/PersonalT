import theme, { colors, rounded, spacing } from "@/src/theme";

import { ScrollView, Text, View } from "react-native";

import { Card } from "@/src/components/card";
import WorkoutSummaryCard from "@/src/components/workout-card";
import { Divider } from "@/src/components/divider";

import AntDesign from "@expo/vector-icons/AntDesign";
import { Entypo } from "@expo/vector-icons";

export default function Index() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      style={{ padding: spacing.md, backgroundColor: colors.background }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: spacing.sm,
            borderRadius: theme.rounded.lg,
            paddingVertical: spacing.sm,
            paddingHorizontal: spacing.md,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.cardBorder,
          }}
        >
          <View
            style={{
              width: 6,
              height: 6,
              borderRadius: rounded.sm,
              backgroundColor: theme.colors.primary,
            }}
          />

          <Text style={{ color: colors.textTertiary }}>Push Pull Legs</Text>
        </View>
        <View
          style={{
            borderRadius: theme.rounded.pill,
            padding: spacing.sm,
            backgroundColor: colors.surface,
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: colors.cardBorder,
          }}
        >
          <AntDesign name="info-circle" size={16} color={colors.textTertiary} />
        </View>
      </View>

      <Divider label="Trening" />

      <WorkoutSummaryCard />

      <Divider label="Twój plan" />

      <View style={{ gap: spacing.md }}>
        <Card padding={"md"}>
          <View
            style={{
              flexDirection: "row",
              gap: spacing.lg,
              alignItems: "center",
            }}
          >
            <Card variant="elevated">
              <AntDesign name="aim" size={24} color={colors.border} />
            </Card>
            <View
              style={{ flex: 1, gap: spacing.sm, justifyContent: "center" }}
            >
              <Text
                style={{
                  color: colors.textPrimary,
                  fontFamily: theme.typography.family.ui,
                  fontSize: theme.typography.size.lg,
                }}
              >
                Push
              </Text>
              <Text
                style={{
                  color: colors.textTertiary,
                  fontFamily: theme.typography.family.ui,
                  fontSize: theme.typography.size.sm,
                }}
              >
                2 ćwiczenia, 9 serii
              </Text>
            </View>
            <Entypo name="chevron-thin-right" size={24} color={colors.border} />
          </View>
        </Card>
        <Card padding={"md"}>
          <View
            style={{
              flexDirection: "row",
              gap: spacing.lg,
              alignItems: "center",
            }}
          >
            <Card variant="elevated">
              <AntDesign name="aim" size={24} color={colors.border} />
            </Card>
            <View
              style={{ flex: 1, gap: spacing.sm, justifyContent: "center" }}
            >
              <Text
                style={{
                  color: colors.textPrimary,
                  fontFamily: theme.typography.family.ui,
                  fontSize: theme.typography.size.lg,
                }}
              >
                Pull
              </Text>
              <Text
                style={{
                  color: colors.textTertiary,
                  fontFamily: theme.typography.family.ui,
                  fontSize: theme.typography.size.sm,
                }}
              >
                3 ćwiczenia, 5 serii
              </Text>
            </View>
            <Entypo name="chevron-thin-right" size={24} color={colors.border} />
          </View>
        </Card>
        <Card padding={"md"}>
          <View
            style={{
              flexDirection: "row",
              gap: spacing.lg,
              alignItems: "center",
            }}
          >
            <Card variant="elevated">
              <AntDesign name="aim" size={24} color={colors.border} />
            </Card>
            <View
              style={{ flex: 1, gap: spacing.sm, justifyContent: "center" }}
            >
              <Text
                style={{
                  color: colors.textPrimary,
                  fontFamily: theme.typography.family.ui,
                  fontSize: theme.typography.size.lg,
                }}
              >
                Legs
              </Text>
              <Text
                style={{
                  color: colors.textTertiary,
                  fontFamily: theme.typography.family.ui,
                  fontSize: theme.typography.size.sm,
                }}
              >
                4 ćwiczenia, 12 serii
              </Text>
            </View>
            <Entypo name="chevron-thin-right" size={24} color={colors.border} />
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}
