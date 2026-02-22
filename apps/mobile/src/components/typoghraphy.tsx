import React from "react";
import { Text } from "react-native";
import type { TextProps, TextStyle } from "react-native";
import theme from "../theme";

// Define functional roles for text
type TypographyVariant =
  | "header" // Large editorial titles (Workout Name)
  | "subheader" // Section headers (Chest & Triceps)
  | "body" // Standard labels and descriptions
  | "data" // The "Receipt" look (Sets, Reps, Weight)
  | "caption" // Tiny muted info (Last week: 20kg)
  | "label"; // Button/Tag text

interface TypographyProps extends TextProps {
  variant?: TypographyVariant;
  color?: keyof typeof theme.colors;
  align?: TextStyle["textAlign"];
}

export const Typography: React.FC<TypographyProps> = ({
  variant = "body",
  color = "textPrimary",
  align = "left",
  style,
  children,
  ...props
}) => {
  const getVariantStyle = (): TextStyle => {
    switch (variant) {
      case "header":
        return {
          fontFamily: theme.typography.family.display, // Playfair Display
          fontSize: theme.typography.size.giant, // Scaled up for editorial feel
          letterSpacing: -0.5,
        };
      case "subheader":
        return {
          fontFamily: theme.typography.family.ui, // Inter
          fontSize: theme.typography.size.xl,
        };
      case "data":
        return {
          fontFamily: theme.typography.family.data, // Inter ExtraBold
          fontSize: theme.typography.size.giant,
          fontVariant: ["tabular-nums"], // Prevents jumping when numbers change
        };
      case "label":
        return {
          fontFamily: theme.typography.family.ui,
          fontSize: theme.typography.size.md,
          textTransform: "uppercase",
          letterSpacing: 1,
        };
      case "caption":
        return {
          fontFamily: theme.typography.family.ui,
          fontSize: theme.typography.size.sm,
          // Note: If color is explicitly passed as a prop, it will override this in the main array
          color: theme.colors.textSecondary,
        };
      default: // 'body'
        return {
          fontFamily: theme.typography.family.ui,
          fontSize: theme.typography.size.md,
          lineHeight: 22,
        };
    }
  };

  return (
    <Text
      style={[
        {
          color: theme.colors[color],
          textAlign: align,
        },
        getVariantStyle(),
        style, // Allows for one-off overrides if absolutely necessary
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};
