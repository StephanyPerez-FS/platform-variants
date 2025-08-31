import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { useResponsive } from "../../hooks/useResponsive";
import { tokens } from "../../theme/tokens";

export const ResponsiveLayout: React.FC<{
  children: React.ReactNode;
  headerContent?: React.ReactNode;
  sidebarContent?: React.ReactNode;
  padding?: boolean;
  scrollable?: boolean;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
}> = ({
  children,
  headerContent,
  sidebarContent,
  padding = true,
  scrollable = true,
  maxWidth = "lg",
}) => {
  const { isDesktop, isTablet, responsive } = useResponsive();
  const Container = scrollable ? ScrollView : View;
  const widths = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    full: "100%",
  } as const;
  const pad = padding
    ? responsive({
        xs: tokens.spacing.md,
        sm: tokens.spacing.lg,
        lg: tokens.spacing.xl,
      })
    : 0;

  if (isDesktop && sidebarContent) {
    return (
      <View style={styles.desktop}>
        <View style={styles.sidebar}>{sidebarContent}</View>
        <View style={styles.main}>
          {headerContent && <View style={styles.header}>{headerContent}</View>}
          <Container
            style={[styles.contentWrap, { padding: pad }]}
            contentContainerStyle={scrollable ? { flexGrow: 1 } : undefined}
          >
            <View style={[styles.content, { maxWidth: widths[maxWidth] }]}>
              {children}
            </View>
          </Container>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {headerContent && <View style={styles.header}>{headerContent}</View>}
      <Container
        style={[styles.contentWrap, { padding: pad }]}
        contentContainerStyle={scrollable ? { flexGrow: 1 } : undefined}
      >
        <View style={[styles.content, { maxWidth: widths[maxWidth] }]}>
          {children}
        </View>
      </Container>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.neutral[50] },
  desktop: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: tokens.colors.neutral[50],
  },
  sidebar: {
    width: 280,
    backgroundColor: tokens.colors.neutral[100],
    borderRightWidth: 1,
    borderRightColor: tokens.colors.neutral[200],
  },
  main: { flex: 1 },
  header: {
    backgroundColor: tokens.colors.neutral[100],
    borderBottomWidth: 1,
    borderBottomColor: tokens.colors.neutral[200],
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
  },
  contentWrap: { flex: 1 },
  content: { flex: 1, alignSelf: "center", width: "100%" },
});
