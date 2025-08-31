import React from "react";
import { View, StyleSheet } from "react-native";
import { tokens } from "../../theme/tokens";

export default function Card({ children }: { children: React.ReactNode }) {
  return <View style={[styles.card, tokens.shadow.md as any]}>{children}</View>;
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.lg,
    marginBottom: tokens.spacing.lg,
  },
});
