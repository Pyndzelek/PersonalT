import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const colors = {
  // 1. BRAND & INTERACTIVE (The core identity)
  primary: "#ED9135", // Main CTA, high-energy actions, active states
  secondary: "#FABD1C", // Highlights, secondary accents, streaks/progress
  tertiary: "#8E4B08", // Muted interactive elements, deep pressed states

  // 2. BACKGROUNDS & SURFACES (Dark mode spatial hierarchy)
  background: "#000000", // Pure OLED black base (app root)
  surface: "#121212", // Default card/container background (Level 1 elevation)
  surfaceHighlight: "#1C1C1E", // Elevated cards, modals, or pressed list states (Level 2)

  // 3. TYPOGRAPHY (Reading hierarchy)
  textPrimary: "#FFFFFF", // Main headers, active data, primary labels
  textSecondary: "#F8F8F7", // Subtitles, descriptions, muted/inactive text
  textTertiary: "rgba(244, 237, 224, 0.32)",

  // 4. STRUCTURAL (Lines and dividers)
  cardBorder: "#313130",
  border: "#8E4B08", // Dividers, outline buttons, input borders (mapping to tertiary)
  transparent: "transparent", // Utility for native blurs and ghost states

  // 5. STATUS & FEEDBACK (iOS Native Defaults)
  success: "#32D74B", // System Green for completed workouts/goals
  error: "#FF453A", // System Red for destructive actions/failures
  warning: "#FF9F0A", // System Orange for alerts/missing data

  glassSubtle: "rgba(255, 255, 255, 0.055)",
  glassMedium: "rgba(255, 255, 255, 0.08)",
  glassTabBar: "rgba(20, 18, 16, 0.78)",
};

export const shadows = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 3,
  },
  accentGlow: {
    shadowColor: colors.primary,
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
} as const;

export const typography = {
  // 1. SEMANTIC FONT FAMILIES
  family: {
    // Large, editorial headers (e.g., "Legs", "Chest Day")
    display: "PlayfairDisplay-Bold",
    // Standard UI text, buttons, descriptions
    ui: "Inter-Medium",
    // Heavy, tabular numbers for "Receipt" data
    data: "Inter-ExtraBold",
  },

  // 2. FONT SIZES (Using t-shirt sizing for predictability)
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    giant: 42, // For those massive editorial headers
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16, // Default screen padding
  lg: 24,
  xl: 32, // apple
  xxl: 48,
};

export const rounded = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  apple: 32,
  pill: 9999,
};

export default {
  colors,
  typography,
  spacing,
  rounded,
};
