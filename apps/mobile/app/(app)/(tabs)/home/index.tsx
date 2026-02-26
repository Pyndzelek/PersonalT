import theme, { colors, rounded, spacing } from "@/src/theme";

import { ScrollView, Text, View } from "react-native";

import { Card } from "@/src/components/card";
import WorkoutSummaryCard from "@/src/components/workout-card";
import { Divider } from "@/src/components/divider";

import AntDesign from "@expo/vector-icons/AntDesign";
import { Entypo } from "@expo/vector-icons";
import { Link } from "expo-router";

export default function Index() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      style={{ padding: spacing.md, backgroundColor: colors.background }}
    >
      <HomeScreenNavigationBar workoutTitle="Push Pull Legs" />

      <Divider label="Trening" />

      <WorkoutSummaryCard
        day={3}
        title="Legs"
        description="Trening skupiający się na dolnych partiach ciała"
        exercisesCount={8}
        seriesCount={25}
        estimatedTime={45}
      />

      <Divider label="Twój plan" />

      <View style={{ gap: spacing.md }}>
        <WorkoutListCard
          id="456"
          title="Push"
          exercisesCount="8 ćwiczeń"
          setsCount="25 serii"
        />

        <WorkoutListCard
          id="436"
          title="Pull"
          exercisesCount="3 ćwiczenia"
          setsCount="17 serii"
        />
        <WorkoutListCard
          id="456"
          title="Legs"
          exercisesCount="4 ćwiczenia"
          setsCount="12 serii"
        />
      </View>
    </ScrollView>
  );
}

function HomeScreenNavigationBar({ workoutTitle }: { workoutTitle: string }) {
  return (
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

        <Text style={{ color: colors.textTertiary }}>{workoutTitle}</Text>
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
  );
}

function WorkoutListCard({
  id,
  title,
  exercisesCount,
  setsCount,
}: {
  id: string;
  title: string;
  exercisesCount: string;
  setsCount: string;
}) {
  return (
    <Link href={`/home/workouts/${id}`} asChild>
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
          <View style={{ flex: 1, gap: spacing.sm, justifyContent: "center" }}>
            <Text
              style={{
                color: colors.textPrimary,
                fontFamily: theme.typography.family.ui,
                fontSize: theme.typography.size.lg,
              }}
            >
              {title}
            </Text>
            <Text
              style={{
                color: colors.textTertiary,
                fontFamily: theme.typography.family.ui,
                fontSize: theme.typography.size.sm,
              }}
            >
              {exercisesCount}, {setsCount}
            </Text>
          </View>
          <Entypo name="chevron-thin-right" size={24} color={colors.border} />
        </View>
      </Card>
    </Link>
  );
}
