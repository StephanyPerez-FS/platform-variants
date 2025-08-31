import React from "react";
import { Text } from "react-native";
import { ResponsiveLayout } from "../../components/responsive/ResponsiveLayout";
import Card from "../../components/design-system/Card";

export default function TasksScreen() {
  return (
    <ResponsiveLayout
      headerContent={
        <Text style={{ fontSize: 22, fontWeight: "700" }}>Tablet • Tasks</Text>
      }
    >
      <Card>
        <Text>Two-pane list/detail recommended (stub)</Text>
      </Card>
    </ResponsiveLayout>
  );
}
