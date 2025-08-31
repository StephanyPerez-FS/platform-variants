import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import PlatformNavigator from "./navigation/PlatformNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <PlatformNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
