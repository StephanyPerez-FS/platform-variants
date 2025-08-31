import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/desktop/HomeScreen";
import TasksScreen from "../screens/desktop/TaskScreen";
import SettingsScreen from "../screens/desktop/SettingsScreen";

const Tab = createBottomTabNavigator();
export default function DesktopNavigator() {
  return (
    <Tab.Navigator screenOptions={{ tabBarLabelStyle: { fontSize: 14 } }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Tasks" component={TasksScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
