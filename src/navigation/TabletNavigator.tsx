// REMOVE the NavigationContainer import
// import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";

// Make sure these paths match your folders
import HomeScreen from "../screens/tablet/HomeScreen";
import TasksScreen from "../screens/tablet/TaskScreen";
import SettingsScreen from "../screens/tablet/SettingsScreen";

const Drawer = createDrawerNavigator();

export default function TabletNavigator() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Tasks" component={TasksScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
    </Drawer.Navigator>
  );
}
