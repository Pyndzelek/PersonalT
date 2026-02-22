import { Dimensions, Platform } from "react-native";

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

  // 4. STRUCTURAL (Lines and dividers)
  cardBorder: "#313130",
  border: "#8E4B08", // Dividers, outline buttons, input borders (mapping to tertiary)
  transparent: "transparent", // Utility for native blurs and ghost states

  // 5. STATUS & FEEDBACK (iOS Native Defaults)
  success: "#32D74B", // System Green for completed workouts/goals
  error: "#FF453A", // System Red for destructive actions/failures
  warning: "#FF9F0A", // System Orange for alerts/missing data
};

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

export const metrics = {
  screenWidth: width,
  screenHeight: height,
  hitSlop: { top: 10, bottom: 10, left: 10, right: 10 }, // Crucial for accessibility on small icons
};

export default {
  colors,
  typography,
  spacing,
  rounded,
  metrics,
};
