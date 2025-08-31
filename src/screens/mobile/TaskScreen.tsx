import React from "react";
import { View, Text } from "react-native";
import { ResponsiveLayout } from "../../components/responsive/ResponsiveLayout";
import Card from "../../components/design-system/Card";

export default function TasksScreen() {
  return (
    <ResponsiveLayout
      headerContent={
        <Text style={{ fontSize: 20, fontWeight: "600" }}>Mobile • Tasks</Text>
      }
    >
      <Card>
        <Text>Today’s tasks (mobile list)</Text>
      </Card>
      <Card>
        <Text>Upcoming</Text>
      </Card>
    </ResponsiveLayout>
  );
}
