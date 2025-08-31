import { Platform } from "react-native";

export function usePlatformFeatures() {
  const isWeb = Platform.OS === "web";
  return {
    isWeb,
    haptics: !isWeb,
    hover: isWeb,
    contextMenus: isWeb,
    gestures: !isWeb,
  };
}
