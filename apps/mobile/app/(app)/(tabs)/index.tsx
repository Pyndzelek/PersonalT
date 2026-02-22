import theme, { colors, spacing } from "@/src/theme";
import useAuth from "@/src/hooks/useAuth";
import { Text, View } from "react-native";
import { Button } from "@/src/components/button";
import { Typography } from "@/src/components/typoghraphy";
import { Card } from "@/src/components/card";
import WorkoutSummaryCard from "@/src/components/workout-card";

export default function Index() {
  const { user } = useAuth();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
        paddingHorizontal: spacing.md,
      }}
    >
      <WorkoutSummaryCard />
      <Card variant="default" padding="lg" style={{ marginTop: spacing.lg }}>
        <Typography variant="header" color="textPrimary">
          Welcome back, {user?.name}!
        </Typography>
        <Button
          label="View Today's Workout"
          style={{ marginTop: spacing.sm }}
        />
      </Card>
    </View>
  );
}
