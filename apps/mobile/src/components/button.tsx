import React from "react";
import { Pressable, Text, StyleSheet, ActivityIndicator } from "react-native";
import theme from "../theme";
import type { PressableProps, ViewStyle, TextStyle } from "react-native";

// 1. Define strict variants and sizes
type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends PressableProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  ...props
}) => {
  // 2. Resolve Dynamic Styles
  const getVariantStyles = (pressed: boolean): ViewStyle => {
    switch (variant) {
      case "primary":
        return {
          // Uses Primary (Red) as base, Tertiary (Brown) for pressed depth
          backgroundColor: pressed
            ? theme.colors.tertiary
            : theme.colors.primary,
          borderColor: "transparent",
          borderWidth: 0,
        };
      case "secondary":
        return {
          backgroundColor: pressed
            ? theme.colors.surface
            : theme.colors.surfaceHighlight,
          borderColor: "transparent",
          borderWidth: 0,
        };
      case "outline":
        return {
          backgroundColor: "transparent",
          // Uses Secondary (Peach) for a bright highlight when pressed
          borderColor: pressed ? theme.colors.secondary : theme.colors.border,
          borderWidth: 1.5,
        };
      case "ghost":
        return {
          backgroundColor: "transparent",
          borderColor: "transparent",
          borderWidth: 0,
          opacity: pressed ? 0.6 : 1,
        };
      default:
        return {};
    }
  };

  const getTextStyles = (): TextStyle => {
    switch (variant) {
      case "primary":
        return { color: theme.colors.textPrimary };
      case "secondary":
        return { color: theme.colors.textSecondary };
      case "outline":
        // Using the secondary (Peach) color for outline text for better visibility
        return { color: theme.colors.secondary };
      case "ghost":
        return { color: theme.colors.primary };
      default:
        return { color: theme.colors.textPrimary };
    }
  };

  const getSizeStyles = (): ViewStyle => {
    switch (size) {
      case "sm":
        return {
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
          minHeight: 36,
        };
      case "md":
        return {
          paddingVertical: theme.spacing.md,
          paddingHorizontal: theme.spacing.lg,
          minHeight: 48,
        }; // HIG 44pt minimum exceeded safely
      case "lg":
        return {
          paddingVertical: theme.spacing.lg,
          paddingHorizontal: theme.spacing.xl,
          minHeight: 56,
        };
      default:
        return {};
    }
  };

  const getFontSize = (): TextStyle => {
    switch (size) {
      case "sm":
        return { fontSize: theme.typography.size.sm };
      case "md":
        return { fontSize: theme.typography.size.md };
      case "lg":
        return { fontSize: theme.typography.size.lg };
      default:
        return { fontSize: theme.typography.size.md };
    }
  };

  // 3. Render
  return (
    <Pressable
      disabled={disabled || loading}
      accessible={true}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      style={({ pressed }) => [
        styles.baseContainer,
        getSizeStyles(),
        getVariantStyles(pressed),
        (disabled || loading) && styles.disabledContainer,
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === "primary"
              ? theme.colors.textPrimary
              : theme.colors.primary
          }
        />
      ) : (
        <>
          {leftIcon && leftIcon}
          <Text
            style={[
              styles.baseText,
              getTextStyles(),
              getFontSize(),
              (disabled || loading) && styles.disabledText,
              textStyle,
            ]}
          >
            {label}
          </Text>
          {rightIcon && rightIcon}
        </>
      )}
    </Pressable>
  );
};

// 4. Static Styles
const styles = StyleSheet.create({
  baseContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.rounded.md,
    gap: theme.spacing.sm, // Handles spacing between icons and text cleanly
  },
  baseText: {
    fontFamily: theme.typography.family.ui,
    textAlign: "center",
  },
  disabledContainer: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.8,
  },
});
