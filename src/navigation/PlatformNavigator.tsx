// src/navigation/PlatformNavigator.tsx
import React from "react";
import { useWindowDimensions } from "react-native";
import MobileNavigator from "./MobileNavigator";
import TabletNavigator from "./TabletNavigator";
import DesktopNavigator from "./DesktopNavigator";

export default function PlatformNavigator() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const isTablet = width >= 768 && width < 1024;

  if (isDesktop) return <DesktopNavigator />;
  if (isTablet) return <TabletNavigator />;
  return <MobileNavigator />;
}
