import React from "react";
import {
  View,
  Pressable,
  StyleSheet,
  type ViewStyle,
  type ViewProps,
} from "react-native";
import theme from "../theme";

type CardVariant = "default" | "elevated" | "outline";

interface CardProps extends ViewProps {
  variant?: CardVariant;
  padding?: keyof typeof theme.spacing | number;
  onPress?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = "default",
  padding = "md",
  onPress,
  disabled = false,
  style,
  children,
  ...props
}) => {
  // Resolve padding dynamically
  const resolvedPadding =
    typeof padding === "number" ? padding : theme.spacing[padding];

  // Resolve base styles based on the variant
  const getVariantStyles = (): ViewStyle => {
    switch (variant) {
      case "elevated":
        return {
          backgroundColor: theme.colors.surfaceHighlight, // Level 2 elevation
          borderWidth: 0,
        };
      case "outline":
        return {
          backgroundColor: theme.colors.surface,
          borderWidth: 1,
          borderColor: theme.colors.border, // Uses your #8E4B08 brown
        };
      case "default":
      default:
        return {
          backgroundColor: theme.colors.surface, // Level 1 elevation
          borderWidth: 1,
          borderColor: theme.colors.cardBorder,
        };
    }
  };

  const baseStyle: ViewStyle = {
    borderRadius: theme.rounded.xl, // 14pt squircle
    padding: resolvedPadding,
    overflow: "hidden",
    ...getVariantStyles(),
  };

  // If it's interactive, wrap in a Pressable for tactile feedback
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={({ pressed }) => [
          baseStyle,
          // Shift to a lighter surface when pressed to simulate depth
          pressed && { backgroundColor: theme.colors.surfaceHighlight },
          disabled && { opacity: 0.5 },
          style,
        ]}
        {...props}
      >
        {children}
      </Pressable>
    );
  }

  // If static, return a simple View
  return (
    <View style={[baseStyle, style]} {...props}>
      {children}
    </View>
  );
};
