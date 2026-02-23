import { View, Text } from "react-native";
import React from "react";
import { colors } from "@/src/theme";

export default function Library() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
      }}
    >
      <Text style={{ color: colors.textPrimary }}>Library</Text>
    </View>
  );
}
