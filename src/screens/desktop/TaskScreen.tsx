import React from "react";
import { Text } from "react-native";
import { ResponsiveLayout } from "../../components/responsive/ResponsiveLayout";
import Card from "../../components/design-system/Card";

export default function TasksScreen() {
  return (
    <ResponsiveLayout
      headerContent={
        <Text style={{ fontSize: 24, fontWeight: "800" }}>Desktop • Tasks</Text>
      }
      maxWidth="xl"
    >
      <Card>
        <Text>Keyboard shortcuts & multi-select (stub)</Text>
      </Card>
    </ResponsiveLayout>
  );
}
