import React from "react";
import { Text } from "react-native";
import { ResponsiveLayout } from "../../components/responsive/ResponsiveLayout";
import Card from "../../components/design-system/Card";

export default function SettingsScreen() {
  return (
    <ResponsiveLayout
      headerContent={
        <Text style={{ fontSize: 24, fontWeight: "800" }}>
          Desktop • Settings
        </Text>
      }
      maxWidth="lg"
    >
      <Card>
        <Text>Tabbed settings (stub)</Text>
      </Card>
    </ResponsiveLayout>
  );
}
