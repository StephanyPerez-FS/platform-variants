import React from "react";
import { Text } from "react-native";
import { ResponsiveLayout } from "../../components/responsive/ResponsiveLayout";
import Card from "../../components/design-system/Card";

export default function SettingsScreen() {
  return (
    <ResponsiveLayout
      headerContent={
        <Text style={{ fontSize: 22, fontWeight: "700" }}>
          Tablet • Settings
        </Text>
      }
    >
      <Card>
        <Text>Grouped settings (stub)</Text>
      </Card>
    </ResponsiveLayout>
  );
}
