import React, { useState } from "react";
import { Pressable, Text, StyleSheet, Platform, ViewStyle } from "react-native";
import { tokens } from "../../theme/tokens";

export default function Button({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  style,
}: {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  style?: ViewStyle | ViewStyle[];
}) {
  const [hovered, setHovered] = useState(false);
  const base = [
    styles.base,
    variant === "primary" ? styles.primary : styles.secondary,
    disabled && styles.disabled,
    style,
  ] as any;
  if (Platform.OS === "web" && hovered && !disabled) base.push(styles.hover);

  return (
    <Pressable
      style={base}
      disabled={disabled}
      accessibilityRole="button"
      onPress={onPress}
      {...(Platform.OS === "web"
        ? {
            onHoverIn: () => setHovered(true),
            onHoverOut: () => setHovered(false),
          }
        : {})}
    >
      <Text
        style={
          variant === "primary" ? styles.textPrimary : styles.textSecondary
        }
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: tokens.touchTarget,
    paddingHorizontal: tokens.spacing.lg,
    paddingVertical: tokens.spacing.sm,
    borderRadius: tokens.radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: { backgroundColor: tokens.colors.primary[500] },
  secondary: {
    borderWidth: 1,
    borderColor: tokens.colors.primary[500],
    backgroundColor: "transparent",
  },
  hover: Platform.select({
    web: { transform: [{ translateY: -1 }], ...(tokens.shadow.md as any) },
    default: {},
  }),
  disabled: { opacity: 0.5 },
  textPrimary: { color: "#fff", fontWeight: "600" },
  textSecondary: { color: tokens.colors.primary[500], fontWeight: "600" },
});
