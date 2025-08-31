import React from "react";
import { Text } from "react-native";
import { ResponsiveLayout } from "../../components/responsive/ResponsiveLayout";
import Card from "../../components/design-system/Card";

export default function SettingsScreen() {
  return (
    <ResponsiveLayout
      headerContent={
        <Text style={{ fontSize: 20, fontWeight: "600" }}>
          Mobile • Settings
        </Text>
      }
    >
      <Card>
        <Text>Preferences</Text>
      </Card>
    </ResponsiveLayout>
  );
}
