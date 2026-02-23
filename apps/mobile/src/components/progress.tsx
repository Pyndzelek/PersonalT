import React from "react";
import { View, StyleSheet, type ViewStyle } from "react-native";
import { colors, rounded } from "../theme";

interface ProgressBarProps {
  /** 0–1 */
  progress: number;
  height?: number;
  style?: ViewStyle;
}

export function ProgressBar({ progress, height = 5, style }: ProgressBarProps) {
  const clamp = Math.min(1, Math.max(0, progress));

  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }, style]}>
      <View
        style={[
          styles.fill,
          { width: `${clamp * 100}%`, height, borderRadius: height / 2 },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: "100%",
    backgroundColor: colors.glassMedium,
    overflow: "hidden",
  },
  fill: {
    backgroundColor: colors.primary,
  },
});
