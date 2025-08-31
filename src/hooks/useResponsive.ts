import { useMemo } from "react";
import { useWindowDimensions, Platform } from "react-native";

const BREAKPOINTS = { xs: 0, sm: 600, md: 768, lg: 1024, xl: 1280 };

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  const breakpoint = useMemo(() => {
    if (width >= BREAKPOINTS.xl) return "xl";
    if (width >= BREAKPOINTS.lg) return "lg";
    if (width >= BREAKPOINTS.md) return "md";
    if (width >= BREAKPOINTS.sm) return "sm";
    return "xs";
  }, [width]);

  const isTablet = width >= BREAKPOINTS.md && width < BREAKPOINTS.lg;
  const isDesktop = width >= BREAKPOINTS.lg;

  const responsive = <T extends number | string>(
    map: Partial<Record<"xs" | "sm" | "md" | "lg" | "xl", T>>
  ) => {
    const order: Array<"xs" | "sm" | "md" | "lg" | "xl"> = [
      "xs",
      "sm",
      "md",
      "lg",
      "xl",
    ];
    const idx = order.indexOf(breakpoint as any);
    for (let i = idx; i >= 0; i--) {
      const key = order[i];
      if (map[key] != null) return map[key]!;
    }
    return map.xs as T;
  };

  return {
    width,
    height,
    breakpoint,
    isTablet,
    isDesktop,
    responsive,
    platform: Platform.OS,
  };
}
