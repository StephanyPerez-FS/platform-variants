import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/mobile/HomeScreen";
import TasksScreen from "../screens/mobile/TaskScreen";
import SettingsScreen from "../screens/mobile/SettingsScreen";

const Tab = createBottomTabNavigator();

export const MobileNavigator: React.FC = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Tasks" component={TasksScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};
