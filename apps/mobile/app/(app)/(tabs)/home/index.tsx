import theme, { colors, rounded, spacing } from "@/src/theme";

import { ScrollView, Text, View } from "react-native";

import { Card } from "@/src/components/card";
import WorkoutSummaryCard from "@/src/components/workout-card";
import { Divider } from "@/src/components/divider";

import AntDesign from "@expo/vector-icons/AntDesign";
import { Entypo } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useActiveWorkoutPlan } from "@/src/api/hooks/useWorkoutPlan";
import { ActivityIndicator } from "react-native";

export default function Index() {
  const { data: workoutPlan, isLoading, error } = useActiveWorkoutPlan();

  if (isLoading) {
    return (
      <View
        style={{
          alignContent: "center",
          justifyContent: "center",
          flex: 1,
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }
  if (error) {
    return (
      <View
        style={{
          alignContent: "center",
          justifyContent: "center",
          flex: 1,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "red" }}>Error: {error.message}</Text>
      </View>
    );
  }

  if (!workoutPlan) {
    return (
      <View
        style={{
          alignContent: "center",
          justifyContent: "center",
          flex: 1,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "red" }}>No data available</Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      style={{ padding: spacing.md, backgroundColor: colors.background }}
    >
      <HomeScreenNavigationBar
        workoutTitle={workoutPlan.title || "Twój plan"}
      />

      <Divider label="Trening" />

      <WorkoutSummaryCard
        day={3}
        title={workoutPlan.workouts[0].title}
        description={workoutPlan.workouts[0].description || "Brak opisu"}
        exercisesCount={8}
        seriesCount={25}
        estimatedTime={45}
      />

      <Divider label="Twój plan" />

      <View style={{ gap: spacing.md }}>
        {workoutPlan.workouts.map((workout) => (
          <WorkoutListCard
            key={workout.id}
            id={workout.id}
            title={workout.title}
            exercisesCount={`${workout.workoutExercises.length} ćwiczeń`}
            setsCount={`${workout.workoutExercises[0]?.sets} serii`}
          />
        ))}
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
