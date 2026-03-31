import React from "react";
import { View, Text, StyleSheet, type ViewStyle } from "react-native";
import { colors, spacing, typography } from "../theme";

interface DividerProps {
  label?: string;
  style?: ViewStyle;
}

export function Divider({ label, style }: DividerProps) {
  return (
    <View style={[styles.row, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginVertical: spacing.lg,
  },
  label: {
    fontFamily: typography.family.ui,
    fontSize: typography.size.sm,
    fontWeight: "300",
    letterSpacing: 1.0,
    textTransform: "uppercase",
    color: colors.textTertiary,
  } as any,
  line: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.cardBorder,
  },
});
